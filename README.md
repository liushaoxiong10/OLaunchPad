# Launchpad Pro - Modern macOS Launchpad Replacement

<div align="center">
  <img src="assets/icon_512x512.png" alt="Launchpad Pro Icon" width="128" height="128">
</div>

English | [中文](README_CN.md)

A modern, customizable replacement for macOS Launchpad built with Electron and React. Features a beautiful interface with animations, search functionality, category filtering, customizable themes, and a custom application icon.

## Features

### 🎨 **Modern Interface**
- Beautiful glassmorphism design with blur effects
- Dark and light theme support
- Smooth animations and transitions
- Responsive design that works on all screen sizes

### 🔍 **Smart Search**
- Fuzzy search powered by Fuse.js
- Search by app name or category
- Real-time filtering as you type
- Auto-focus search bar for quick access

### 📂 **Category Organization**
- Automatic app categorization
- Filter apps by category with beautiful icons
- Customizable category display

### ⚙️ **Customization Options**
- Multiple grid sizes (Small, Medium, Large)
- Theme switching (Dark/Light)
- Toggle animations on/off
- Show/hide category filters
- Settings persist between sessions

### ⌨️ **Keyboard Shortcuts**
- `F4` - Toggle Launchpad visibility
- `Escape` - Close Launchpad or settings
- `Enter/Space` - Launch selected app
- Auto-focus search for immediate typing

### 🚀 **Performance**
- Fast app detection and loading
- Efficient rendering with React and Framer Motion
- Minimal memory footprint
- Native macOS integration
- Custom application icon and branding

### 🎯 **Custom Icon Design**
- Colorful 3x3 grid icon representing app organization
- Modern flat design with vibrant colors
- High-resolution support for all screen densities
- Professional branding that stands out in the dock

## Installation

### Prerequisites
- Node.js 16 or higher
- npm or yarn
- macOS 10.14 or higher

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd launchpad
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Development mode**
   ```bash
   npm run dev
   ```
   This will start both the React development server and Electron app.

4. **Build for production**
   ```bash
   npm run dist
   ```
   This creates a distributable DMG file in the `dist` folder.

5. **Development build**
   ```bash
   npm run build
   ```
   This builds the React app for production without packaging.

## Usage

### First Launch
1. Launch the app
2. Press `F4` to open Launchpad
3. Start typing to search for apps
4. Click the settings icon (⚙️) to customize

### Navigation
- **Search**: Type to filter apps instantly
- **Categories**: Click category buttons to filter
- **Launch Apps**: Click any app icon to launch
- **Settings**: Click the gear icon for customization

### Keyboard Navigation
- Use `Tab` to navigate between elements
- `Enter` or `Space` to activate buttons/apps
- `Escape` to close dialogs or the app

## Customization

### Themes
- **Dark Theme**: Modern dark interface with blue accents
- **Light Theme**: Clean light interface

### Grid Sizes
- **Small**: Compact 60px icons, perfect for many apps
- **Medium**: Balanced 80px icons (default)
- **Large**: Spacious 100px icons for better visibility

### Categories
Apps are automatically categorized into:
- Development (Xcode, VS Code, Terminal)
- Graphics (Photoshop, Sketch, GIMP)
- Productivity (Office apps, Notes, Notion)
- Entertainment (Spotify, Netflix, Games)
- Utilities (System tools, Activity Monitor)
- Communication (Slack, Discord, Mail)
- And more...

## Development

### Project Structure
```
launchpad/
├── assets/
│   ├── icon.icns          # Application icon (ICNS format)
│   ├── icon.iconset/      # Icon source files
│   └── icon_512x512.png   # Source icon image
├── build/                 # React build output
├── dist/                  # Electron distribution files
├── public/
│   ├── electron.js        # Electron main process
│   ├── preload.js         # Electron preload script
│   └── index.html         # HTML template
├── src/
│   ├── components/        # React components
│   │   ├── AppGrid.js     # App grid layout
│   │   ├── AppIcon.js     # Individual app icons
│   │   ├── CategoryFilter.js # Category filtering
│   │   ├── SearchBar.js   # Search functionality
│   │   └── Settings.js    # Settings modal
│   ├── App.js             # Main React component
│   ├── App.css            # Main styles
│   └── index.js           # React entry point
├── .gitignore             # Git ignore rules
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

### Available Scripts

- `npm start` - Run Electron app in production mode
- `npm run dev` - Development mode with hot reload
- `npm run start-react` - Start React dev server only
- `npm run build` - Build React app for production
- `npm run electron` - Start Electron with built React app
- `npm run dist` - Create distributable DMG package
- `npm run pack` - Package app without creating installer

### Technologies Used

- **Electron** - Desktop app framework
- **React** - UI library
- **Framer Motion** - Animation library
- **Fuse.js** - Fuzzy search
- **Electron Store** - Settings persistence
- **Electron Builder** - App packaging and distribution

## Custom Icon

The application features a custom-designed icon that represents the app's core functionality - organizing applications in a grid layout. The icon consists of a colorful 3x3 grid of squares with vibrant colors, symbolizing the organized nature of the launchpad.

<div align="center">
  <img src="assets/icon_512x512.png" alt="Custom Icon Design" width="256" height="256">
  <p><em>Custom 3x3 grid icon representing app organization</em></p>
</div>

### Icon Assets
- **Source Vector**: `assets/icon_512x512.svg` - Scalable vector source
- **Source Image**: `assets/icon_512x512.png` - High-resolution raster version
- **Icon Set**: `assets/icon.iconset/` - Contains all required icon sizes for macOS
- **ICNS File**: `assets/icon.icns` - Final icon file used by the application

### Icon Sizes Included
- 16x16, 32x32, 128x128, 256x256, 512x512 pixels
- Retina (@2x) variants for crisp display on high-DPI screens

### Customizing the Icon
To use your own icon:

1. Replace `assets/icon_512x512.png` with your 512x512 PNG image
2. Regenerate the iconset:
   ```bash
   # Create iconset directory
   mkdir -p assets/icon.iconset
   
   # Generate all required sizes
   sips -z 16 16 assets/icon_512x512.png --out assets/icon.iconset/icon_16x16.png
   sips -z 32 32 assets/icon_512x512.png --out assets/icon.iconset/icon_16x16@2x.png
   sips -z 32 32 assets/icon_512x512.png --out assets/icon.iconset/icon_32x32.png
   sips -z 64 64 assets/icon_512x512.png --out assets/icon.iconset/icon_32x32@2x.png
   sips -z 128 128 assets/icon_512x512.png --out assets/icon.iconset/icon_128x128.png
   sips -z 256 256 assets/icon_512x512.png --out assets/icon.iconset/icon_128x128@2x.png
   sips -z 256 256 assets/icon_512x512.png --out assets/icon.iconset/icon_256x256.png
   sips -z 512 512 assets/icon_512x512.png --out assets/icon.iconset/icon_256x256@2x.png
   sips -z 512 512 assets/icon_512x512.png --out assets/icon.iconset/icon_512x512.png
   cp assets/icon_512x512.png assets/icon.iconset/icon_512x512@2x.png
   ```
3. Create the ICNS file:
   ```bash
   iconutil -c icns assets/icon.iconset -o assets/icon.icns
   ```
4. Rebuild the application:
   ```bash
   npm run dist
   ```

## Configuration

### Global Shortcut
By default, `F4` toggles the Launchpad. To change this:

1. Edit `public/electron.js`
2. Find `globalShortcut.register('F4', toggleWindow)`
3. Replace `'F4'` with your preferred shortcut

### App Categories
To customize app categorization:

1. Edit the `categorizeApp` function in `public/electron.js`
2. Add or modify category mappings
3. Update category icons in `src/components/CategoryFilter.js`

### Build Configuration
The application uses Electron Builder for packaging. Key configuration in `package.json`:

- **Icon**: Custom icon located at `assets/icon.icns`
- **App ID**: `com.launchpadpro.app`
- **Target**: macOS DMG for both Intel and Apple Silicon
- **Files**: Includes build output and assets directory

## Troubleshooting

### Common Issues

**App doesn't show installed applications**
- Ensure the app has proper permissions
- Check that Applications folder is accessible
- Try running with elevated permissions

**Shortcut not working**
- Check if another app is using the same shortcut
- Try a different key combination
- Restart the app after changing shortcuts

**Performance issues**
- Disable animations in settings
- Reduce grid size
- Close other resource-intensive apps

### Debug Mode
To enable debug mode:
1. Set `NODE_ENV=development`
2. Open Developer Tools with `Cmd+Option+I`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Inspired by macOS Launchpad
- Built with modern web technologies
- Icons and design inspired by macOS Big Sur/Monterey

---

**Note**: This is a replacement for macOS Launchpad, not a modification of the original. Both can coexist on your system.