const { app, BrowserWindow, globalShortcut, screen, ipcMain } = require('electron');
const path = require('path');
const { exec } = require('child_process');
const fs = require('fs');
const Store = require('electron-store');

const store = new Store();
let mainWindow;
let isVisible = false;

// Helper function to find .icns files in app directory
function findIconFiles(appPath) {
  const iconFiles = [];
  try {
    // Search recursively for .icns files, but limit depth to avoid performance issues
    const searchPaths = [
      appPath,
      path.join(appPath, 'Contents'),
      path.join(appPath, 'Contents/Resources'),
      path.join(appPath, 'Wrapper'),
      path.join(appPath, 'Resources')
    ];
    
    for (const searchPath of searchPaths) {
      if (fs.existsSync(searchPath)) {
        try {
          const files = fs.readdirSync(searchPath);
          for (const file of files) {
            if (file.endsWith('.icns')) {
              iconFiles.push(path.join(searchPath, file));
            }
          }
        } catch (err) {
          // Ignore permission errors or other issues
          continue;
        }
      }
    }
  } catch (err) {
    // Ignore errors in icon search
  }
  return iconFiles;
}

function createWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;
  
  mainWindow = new BrowserWindow({
    width: width,
    height: height,
    x: primaryDisplay.bounds.x,
    y: primaryDisplay.bounds.y,
    show: false,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    fullscreenable: false,
    icon: path.join(__dirname, '../build/icon.svg'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  const isDev = process.env.NODE_ENV === 'development' && process.env.ELECTRON_IS_DEV !== 'false';
  
  if (isDev) {
    mainWindow.loadURL('http://localhost:3000');
    // mainWindow.webContents.openDevTools(); // Uncomment for debugging
  } else {
    mainWindow.loadFile(path.join(__dirname, '../build/index.html'));
  }

  mainWindow.on('blur', () => {
    if (isVisible) {
      hideWindow();
    }
  });
}

function showWindow() {
  if (mainWindow) {
    mainWindow.show();
    mainWindow.focus();
    isVisible = true;
  }
}

function hideWindow() {
  if (mainWindow) {
    mainWindow.hide();
    isVisible = false;
  }
}

function toggleWindow() {
  if (isVisible) {
    hideWindow();
  } else {
    showWindow();
  }
}

// Fullscreen functionality removed - window now defaults to fill current screen

// Get installed applications
function getInstalledApps() {
  return new Promise((resolve) => {
    const apps = [];
    const appDirs = [
      '/Applications',
      '/System/Applications',
      path.join(process.env.HOME, 'Applications')
    ];

    let processed = 0;
    
    appDirs.forEach(dir => {
      if (fs.existsSync(dir)) {
        fs.readdir(dir, (err, files) => {
          if (!err) {
            files.forEach(file => {
              if (file.endsWith('.app')) {
                const appPath = path.join(dir, file);
                const appName = file.replace('.app', '');
                
                apps.push({
                  name: appName,
                  path: appPath,
                  icon: getAppIcon(appPath),
                  category: categorizeApp(appName)
                });
              }
            });
          }
          processed++;
          if (processed === appDirs.length) {
            resolve(apps.sort((a, b) => a.name.localeCompare(b.name)));
          }
        });
      } else {
        processed++;
        if (processed === appDirs.length) {
          resolve(apps.sort((a, b) => a.name.localeCompare(b.name)));
        }
      }
    });
  });
}

function getAppIcon(appPath) {
  try {
    // Handle wrapper apps (like Xiaomi Home.app)
    const wrapperBundlePath = path.join(appPath, 'WrappedBundle');
    if (fs.existsSync(wrapperBundlePath)) {
      // For wrapper apps, try to find the actual app bundle
      const wrappedAppPath = fs.readlinkSync(wrapperBundlePath);
      if (wrappedAppPath) {
        const actualAppPath = path.resolve(appPath, wrappedAppPath);
        if (fs.existsSync(actualAppPath)) {
          // Recursively try to get icon from the wrapped app
          const wrappedIcon = getAppIcon(actualAppPath);
          if (wrappedIcon) return wrappedIcon;
        }
      }
    }

    // First, try to find the Info.plist to get the correct icon name
    const infoPlistPath = path.join(appPath, 'Contents/Info.plist');
    if (fs.existsSync(infoPlistPath)) {
      // Read the plist file to get the icon file name
      const plistContent = fs.readFileSync(infoPlistPath, 'utf8');
      
      // Extract CFBundleIconFile or CFBundleIconName
      let iconName = null;
      const iconFileMatch = plistContent.match(/<key>CFBundleIconFile<\/key>\s*<string>([^<]+)<\/string>/);
      const iconNameMatch = plistContent.match(/<key>CFBundleIconName<\/key>\s*<string>([^<]+)<\/string>/);
      
      if (iconFileMatch) {
        iconName = iconFileMatch[1];
      } else if (iconNameMatch) {
        iconName = iconNameMatch[1];
      }
      
      if (iconName) {
        // Remove .icns extension if present
        iconName = iconName.replace(/\.icns$/, '');
        
        // Try different possible icon paths
        const possiblePaths = [
          path.join(appPath, 'Contents/Resources', `${iconName}.icns`),
          path.join(appPath, 'Contents/Resources', `${iconName}.png`),
          path.join(appPath, 'Contents/Resources', 'AppIcon.icns'),
          // Support for Wrapper/Runner.app structure
          path.join(appPath, 'Wrapper/Runner.app/AppIcon60x60@2x.png'),
          path.join(appPath, 'Wrapper/Runner.app/Contents/Resources/AppIcon60x60@2x.png')
        ];
        
        for (const iconPath of possiblePaths) {
          if (fs.existsSync(iconPath)) {
            try {
              if (iconPath.endsWith('.icns')) {
                // Convert .icns to PNG using sips (macOS built-in tool)
                const { exec } = require('child_process');
                const tempPngPath = path.join(__dirname, 'temp', `${path.basename(iconPath, '.icns')}.png`);
                
                // Ensure temp directory exists
                const tempDir = path.dirname(tempPngPath);
                if (!fs.existsSync(tempDir)) {
                  fs.mkdirSync(tempDir, { recursive: true });
                }
                
                // Use sips to convert .icns to PNG synchronously
                 try {
                   console.log('Converting icon:', iconPath, 'to', tempPngPath);
                   require('child_process').execSync(`sips -s format png "${iconPath}" --out "${tempPngPath}" --resampleWidth 512 --resampleHeight 512`, { stdio: 'pipe' });
                   
                   if (fs.existsSync(tempPngPath)) {
                     const iconData = fs.readFileSync(tempPngPath);
                     const base64 = iconData.toString('base64');
                     console.log('Successfully converted icon for', path.basename(appPath), '- size:', iconData.length, 'bytes');
                     
                     // Clean up temp file
                     try {
                       fs.unlinkSync(tempPngPath);
                     } catch (cleanupErr) {
                       console.warn('Failed to cleanup temp file:', tempPngPath);
                     }
                     
                     return `data:image/png;base64,${base64}`;
                   } else {
                     console.warn('Converted PNG file not found:', tempPngPath);
                   }
                 } catch (sipsErr) {
                   console.warn('Failed to convert .icns to PNG using sips:', iconPath, sipsErr.message);
                   // Continue to try other methods
                 }
              } else if (iconPath.endsWith('.png')) {
                const iconData = fs.readFileSync(iconPath);
                const base64 = iconData.toString('base64');
                return `data:image/png;base64,${base64}`;
              }
            } catch (err) {
              console.warn('Failed to process icon file:', iconPath, err);
              continue;
            }
          }
        }
      }
    }

    // Fallback: try common icon names and alternative locations
    const commonIconPaths = [
      path.join(appPath, 'Contents/Resources/AppIcon.icns'),
      path.join(appPath, 'Contents/Resources/app.icns'),
      path.join(appPath, 'Contents/Resources/icon.icns'),
      path.join(appPath, 'Contents/Resources/application.icns'),
      // For wrapper apps or non-standard structures
      path.join(appPath, 'AppIcon.icns'),
      path.join(appPath, 'icon.icns'),
      // Support for Wrapper/Runner.app structure
      path.join(appPath, 'Wrapper/Runner.app/AppIcon60x60@2x.png'),
      path.join(appPath, 'Wrapper/Runner.app/Contents/Resources/AppIcon60x60@2x.png'),
      // Try to find any .icns file in the app directory
      ...findIconFiles(appPath)
    ];
    
    for (const iconPath of commonIconPaths) {
      if (fs.existsSync(iconPath)) {
        try {
          if (iconPath.endsWith('.icns')) {
            // Convert .icns to PNG using sips
            const tempPngPath = path.join(__dirname, 'temp', `${path.basename(iconPath, '.icns')}.png`);
            
            // Ensure temp directory exists
            const tempDir = path.dirname(tempPngPath);
            if (!fs.existsSync(tempDir)) {
              fs.mkdirSync(tempDir, { recursive: true });
            }
            
            require('child_process').execSync(`sips -s format png "${iconPath}" --out "${tempPngPath}" --resampleWidth 128 --resampleHeight 128`, { stdio: 'pipe' });
            
            if (fs.existsSync(tempPngPath)) {
              const iconData = fs.readFileSync(tempPngPath);
              const base64 = iconData.toString('base64');
              
              // Clean up temp file
              try {
                fs.unlinkSync(tempPngPath);
              } catch (cleanupErr) {
                console.warn('Failed to cleanup temp file:', tempPngPath);
              }
              
              return `data:image/png;base64,${base64}`;
            }
          } else if (iconPath.endsWith('.png')) {
            // Directly read PNG file
            const iconData = fs.readFileSync(iconPath);
            const base64 = iconData.toString('base64');
            return `data:image/png;base64,${base64}`;
          }
        } catch (err) {
          console.warn('Failed to process fallback icon:', iconPath, err.message);
          continue;
        }
      }
    }
    
    // If no icon found, log for debugging and return null so the component can use fallback
    console.warn('No icon found for app:', path.basename(appPath));
    return null;
  } catch (error) {
    console.error('Error getting app icon for', path.basename(appPath), ':', error.message);
    return null;
  }
}

function categorizeApp(appName) {
  const settings = store.get('settings', {});
  const customCategories = settings.customCategories || {};
  
  const defaultCategories = {
    'Development': ['Xcode', 'Visual Studio Code', 'Terminal', 'iTerm', 'Sublime Text'],
    'Graphics': ['Photoshop', 'Illustrator', 'Sketch', 'Figma', 'GIMP'],
    'Productivity': ['Microsoft Word', 'Excel', 'PowerPoint', 'Notion', 'Obsidian'],
    'Entertainment': ['Spotify', 'Netflix', 'YouTube', 'VLC', 'QuickTime Player'],
    'Utilities': ['Activity Monitor', 'Disk Utility', 'System Preferences', 'Finder'],
    'Communication': ['Slack', 'Discord', 'Zoom', 'Messages', 'Mail']
  };
  
  // Merge custom categories with default categories
  const allCategories = { ...defaultCategories, ...customCategories };

  for (const [category, apps] of Object.entries(allCategories)) {
    if (apps.some(app => appName.toLowerCase().includes(app.toLowerCase()))) {
      return category;
    }
  }
  return 'Other';
}

app.whenReady().then(() => {
  createWindow();
  
  // Register global shortcut (F4 key to toggle)
  globalShortcut.register('F4', toggleWindow);
  
  // Fullscreen shortcut removed
  
  // Alternative shortcut (Cmd+Space, but this might conflict with Spotlight)
  // globalShortcut.register('CommandOrControl+Space', toggleWindow);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

// IPC handlers
ipcMain.handle('get-apps', async () => {
  return await getInstalledApps();
});

ipcMain.handle('launch-app', (event, appPath) => {
  exec(`open "${appPath}"`, (error) => {
    if (error) {
      console.error('Error launching app:', error);
    } else {
      hideWindow();
    }
  });
});

ipcMain.handle('hide-window', () => {
  hideWindow();
});

// Fullscreen IPC handlers removed

ipcMain.handle('get-settings', () => {
  return store.get('settings', {
    theme: 'dark',
    gridSize: 'medium',
    showCategories: true,
    animationsEnabled: true
  });
});

ipcMain.handle('save-settings', (event, settings) => {
  store.set('settings', settings);
});

ipcMain.handle('get-custom-categories', () => {
  const settings = store.get('settings', {});
  return settings.customCategories || {};
});

ipcMain.handle('save-custom-categories', (event, customCategories) => {
  const settings = store.get('settings', {});
  settings.customCategories = customCategories;
  store.set('settings', settings);
});

ipcMain.handle('add-custom-category', (event, categoryName, apps) => {
  const settings = store.get('settings', {});
  const customCategories = settings.customCategories || {};
  customCategories[categoryName] = apps;
  settings.customCategories = customCategories;
  store.set('settings', settings);
  return customCategories;
});

ipcMain.handle('remove-custom-category', (event, categoryName) => {
  const settings = store.get('settings', {});
  const customCategories = settings.customCategories || {};
  delete customCategories[categoryName];
  settings.customCategories = customCategories;
  store.set('settings', settings);
  return customCategories;
});

ipcMain.handle('update-custom-category', (event, oldName, newName, apps) => {
  const settings = store.get('settings', {});
  const customCategories = settings.customCategories || {};
  
  if (oldName !== newName) {
    delete customCategories[oldName];
  }
  customCategories[newName] = apps;
  
  settings.customCategories = customCategories;
  store.set('settings', settings);
  return customCategories;
});