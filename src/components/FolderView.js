import React from 'react';
import { motion } from 'framer-motion';
import AppIcon from './AppIcon';
import './FolderView.css';

const FolderView = ({ folder, onClose, onAppLaunch, onRemoveFromFolder, gridSize, animationsEnabled }) => {
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleRemoveApp = (app) => {
    onRemoveFromFolder(folder.id, app);
    if (folder.apps.length <= 1) {
      onClose(); // Close folder view if no apps left
    }
  };

  return (
    <motion.div
      className="folder-view-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={handleBackdropClick}
    >
      <motion.div
        className="folder-view-content"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="folder-view-header">
          <h2>{folder.name}</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>
        
        <div className={`folder-view-grid grid-${gridSize}`}>
          {folder.apps.map((app) => (
            <div key={app.path} className="folder-app-item">
              <AppIcon
                app={app}
                onLaunch={onAppLaunch}
                size={gridSize}
                animationsEnabled={animationsEnabled}
              />
              <button
                className="remove-app-btn"
                onClick={() => handleRemoveApp(app)}
                title="Remove from folder"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        
        {folder.apps.length === 0 && (
          <div className="empty-folder">
            <p>This folder is empty</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default FolderView;