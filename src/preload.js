const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getApps: () => ipcRenderer.invoke('get-apps'),
  launchApp: (appPath) => ipcRenderer.invoke('launch-app', appPath),
  hideWindow: () => ipcRenderer.invoke('hide-window'),
  toggleFullscreen: () => ipcRenderer.invoke('toggle-fullscreen'),
  getFullscreenStatus: () => ipcRenderer.invoke('get-fullscreen-status'),
  getSettings: () => ipcRenderer.invoke('get-settings'),
  saveSettings: (settings) => ipcRenderer.invoke('save-settings', settings),
  getCustomCategories: () => ipcRenderer.invoke('get-custom-categories'),
  saveCustomCategories: (customCategories) => ipcRenderer.invoke('save-custom-categories', customCategories),
  addCustomCategory: (categoryName, apps) => ipcRenderer.invoke('add-custom-category', categoryName, apps),
  removeCustomCategory: (categoryName) => ipcRenderer.invoke('remove-custom-category', categoryName),
  updateCustomCategory: (oldName, newName, apps) => ipcRenderer.invoke('update-custom-category', oldName, newName, apps)
});