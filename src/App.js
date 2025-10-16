import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Fuse from 'fuse.js';
import PaginatedAppGrid from './components/PaginatedAppGrid';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import Settings from './components/Settings';
import EditMode from './components/EditMode';
import FolderView from './components/FolderView';
import './App.css';

function App() {
  const [apps, setApps] = useState([]);
  const [folders, setFolders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openFolder, setOpenFolder] = useState(null);
  const [settings, setSettings] = useState({
    theme: 'dark',
    gridSize: 'medium',
    showCategories: true,
    animationsEnabled: true,
    language: 'en'
  });
  const [showSettings, setShowSettings] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [longPressTimer, setLongPressTimer] = useState(null);
  const [loading, setLoading] = useState(true);


  // Initialize Fuse.js for fuzzy search
  const fuse = useMemo(() => {
    return new Fuse(apps, {
      keys: ['name', 'category'],
      threshold: 0.3,
      includeScore: true
    });
  }, [apps]);

  // Language translations
  const translations = {
    en: {
      searchPlaceholder: 'Search applications...',
      loading: 'Loading applications...',
      noResults: 'No applications found for',
      settings: 'Settings',
      fullscreen: 'Toggle Fullscreen (F11)'
    },
    zh: {
      searchPlaceholder: '搜索应用程序...',
      loading: '正在加载应用程序...',
      noResults: '未找到应用程序',
      settings: '设置',
      fullscreen: '切换全屏 (F11)'
    }
  };

  const t = translations[settings.language] || translations.en;

  useEffect(() => {
    loadApps();
    loadSettings();
  }, []);

  // Setup gesture handlers
  useEffect(() => {
    let touchStartY = 0;
    let isScrolling = false;
    
    // Handle mouse wheel events
    const handleWheel = (e) => {
      // Detect upward scroll (negative deltaY)
      if (e.deltaY < -50) {
        hideApp();
      }
    };
    
    // Handle touch events for mobile/trackpad gestures
    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
      isScrolling = false;
    };
    
    const handleTouchMove = (e) => {
      if (!isScrolling) {
        const touchY = e.touches[0].clientY;
        const deltaY = touchStartY - touchY;
        
        // Detect upward swipe (positive deltaY means upward)
        if (deltaY > 100) {
          isScrolling = true;
          hideApp();
        }
      }
    };
    
    // Add event listeners
    document.addEventListener('wheel', handleWheel, { passive: true });
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: true });
    
    // Cleanup function
    return () => {
      document.removeEventListener('wheel', handleWheel);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);
  
  const hideApp = async () => {
    try {
      if (window.electronAPI) {
        await window.electronAPI.hideWindow();
      }
    } catch (error) {
      console.error('Error hiding window:', error);
    }
  };

  const loadApps = async () => {
    try {
      if (window.electronAPI) {
        const installedApps = await window.electronAPI.getApps();
        setApps(installedApps);
      } else {
        // Fallback for development
        setApps(getMockApps());
      }
    } catch (error) {
      console.error('Error loading apps:', error);
      setApps(getMockApps());
    } finally {
      setLoading(false);
    }
  };

  const loadSettings = async () => {
    try {
      if (window.electronAPI) {
        const savedSettings = await window.electronAPI.getSettings();
        setSettings(savedSettings);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const saveSettings = async (newSettings) => {
    setSettings(newSettings);
    try {
      if (window.electronAPI) {
        await window.electronAPI.saveSettings(newSettings);
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const getMockApps = () => {
    return [
      { name: 'Safari', category: 'Internet', path: '/Applications/Safari.app' },
      { name: 'Chrome', category: 'Internet', path: '/Applications/Google Chrome.app' },
      { name: 'Visual Studio Code', category: 'Development', path: '/Applications/Visual Studio Code.app' },
      { name: 'Xcode', category: 'Development', path: '/Applications/Xcode.app' },
      { name: 'Photoshop', category: 'Graphics', path: '/Applications/Adobe Photoshop 2024/Adobe Photoshop 2024.app' },
      { name: 'Spotify', category: 'Entertainment', path: '/Applications/Spotify.app' },
      { name: 'Slack', category: 'Communication', path: '/Applications/Slack.app' },
      { name: 'Terminal', category: 'Utilities', path: '/Applications/Utilities/Terminal.app' },
      { name: 'Calculator', category: 'Utilities', path: '/Applications/Calculator.app' },
      { name: 'Notes', category: 'Productivity', path: '/Applications/Notes.app' }
    ];
  };

  const filteredApps = useMemo(() => {
    let result = apps;

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(app => app.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm.trim()) {
      const searchResults = fuse.search(searchTerm);
      result = searchResults.map(result => result.item);
    }

    return result;
  }, [apps, selectedCategory, searchTerm, fuse]);

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(apps.map(app => app.category))];
    return cats.sort();
  }, [apps]);

  const handleAppLaunch = async (app) => {
    if (editMode) return; // Disable launch in edit mode
    
    try {
      if (window.electronAPI) {
        await window.electronAPI.launchApp(app.path);
      } else {
        console.log('Would launch:', app.name);
      }
    } catch (error) {
      console.error('Error launching app:', error);
    }
  };

  // Handle folder launch (open folder view)
  const handleFolderLaunch = (folder) => {
    setOpenFolder(folder);
  };

  // Handle folder rename
  const handleFolderRename = (folderId, newName) => {
    setFolders(prevFolders => 
      prevFolders.map(folder => 
        folder.id === folderId 
          ? { ...folder, name: newName }
          : folder
      )
    );
  };

  // Handle folder creation
  const handleCreateFolder = (app1, app2) => {
    const newFolder = {
      id: `folder_${Date.now()}`,
      name: 'New Folder',
      type: 'folder',
      apps: [app1, app2],
      category: app1.category // Use first app's category
    };

    // Add new folder
    setFolders(prevFolders => [...prevFolders, newFolder]);

    // Remove apps from main apps list
    setApps(prevApps => 
      prevApps.filter(app => 
        app.path !== app1.path && app.path !== app2.path
      )
    );
  };

  // Handle removing app from folder
  const handleRemoveAppFromFolder = (folderId, appToRemove) => {
    setFolders(prevFolders => {
      return prevFolders.map(folder => {
        if (folder.id === folderId) {
          const updatedApps = folder.apps.filter(app => app.path !== appToRemove.path);
          
          // If folder has only one app left, dissolve the folder
          if (updatedApps.length <= 1) {
            // Add remaining apps back to main apps list
            setApps(prevApps => [...prevApps, ...updatedApps]);
            return null; // Mark for removal
          }
          
          return { ...folder, apps: updatedApps };
        }
        return folder;
      }).filter(Boolean); // Remove null folders
    });

    // Add removed app back to main apps list
    setApps(prevApps => [...prevApps, appToRemove]);
  };

  // Close folder view
  const handleCloseFolderView = () => {
    setOpenFolder(null);
  };

  const handleLongPressStart = () => {
    const timer = setTimeout(() => {
      setEditMode(true);
    }, 800); // 800ms long press
    setLongPressTimer(timer);
  };

  const handleLongPressEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleUpdateAppCategory = async (app, newCategory) => {
    try {
      // Update the app's category locally
      const updatedApps = apps.map(a => 
        a.path === app.path ? { ...a, category: newCategory } : a
      );
      setApps(updatedApps);
      
      // Here you could also save the category change to persistent storage
      // For now, we'll just update the local state
    } catch (error) {
      console.error('Error updating app category:', error);
    }
  };

  const exitEditMode = () => {
    setEditMode(false);
  };

  const handleEscape = (e) => {
    if (e.key === 'Escape') {
      if (showSettings) {
        setShowSettings(false);
      } else if (window.electronAPI) {
        window.electronAPI.hideWindow();
      }
    }
  };

  // Fullscreen key handler removed

  // Fullscreen toggle function removed

  useEffect(() => {
    const handleKeyPress = (e) => {
      handleEscape(e);
    };
    
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [showSettings]);

  if (loading) {
    return (
      <div className={`app ${settings.theme}`}>
        <div className="loading">
          <motion.div
            className="loading-spinner"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p>{t.loading}</p>
        </div>
      </div>
    );
  }
  return (
    <div className={`app ${settings.theme}`} data-grid-size={settings.gridSize}>
      <motion.div
        className="app-container"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="header">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            placeholder={t.searchPlaceholder}
          />
          <div className="header-actions">

            <button
              className="settings-btn"
              onClick={() => setShowSettings(true)}
              title={t.settings}
            >
              ⚙️
            </button>
          </div>
        </div>

        {settings.showCategories && (
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        )}

        <div className="content">
          <PaginatedAppGrid
            apps={filteredApps}
            folders={folders.filter(folder => 
              selectedCategory === 'All' || folder.category === selectedCategory
            )}
            onAppLaunch={handleAppLaunch}
            onFolderLaunch={handleFolderLaunch}
            onFolderRename={handleFolderRename}
            onCreateFolder={handleCreateFolder}
            gridSize={settings.gridSize}
            animationsEnabled={settings.animationsEnabled}
            onLongPressStart={handleLongPressStart}
            onLongPressEnd={handleLongPressEnd}
            appsPerPage={20}
          />
        </div>

        {filteredApps.length === 0 && searchTerm && (
          <motion.div
            className="no-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <p>{t.noResults} "{searchTerm}"</p>
          </motion.div>
        )}
      </motion.div>

      <AnimatePresence>
        {showSettings && (
          <Settings
            settings={settings}
            onSettingsChange={saveSettings}
            onClose={() => setShowSettings(false)}
          />
        )}
      </AnimatePresence>
      
      {editMode && (
        <EditMode
          apps={apps}
          onUpdateAppCategory={handleUpdateAppCategory}
          onExit={exitEditMode}
        />
      )}
      
      {/* Folder View Modal */}
      {openFolder && (
        <FolderView
          folder={openFolder}
          onClose={handleCloseFolderView}
          onAppLaunch={handleAppLaunch}
          onRemoveApp={(app) => handleRemoveAppFromFolder(openFolder.id, app)}
          gridSize={settings.gridSize}
        />
      )}
    </div>
  );
}

export default App;