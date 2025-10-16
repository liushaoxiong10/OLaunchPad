import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Folder.css';

const Folder = ({ folder, onLaunch, onRename, size, animationsEnabled }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(folder.name);

  const handleClick = () => {
    if (!isEditing) {
      onLaunch(folder);
    }
  };

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleNameSubmit = () => {
    if (editName.trim() && editName !== folder.name) {
      onRename(folder.id, editName.trim());
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleNameSubmit();
    } else if (e.key === 'Escape') {
      setEditName(folder.name);
      setIsEditing(false);
    }
  };

  const getPreviewApps = () => {
    return folder.apps.slice(0, 4); // Show up to 4 app icons in folder preview
  };

  return (
    <motion.div
      className={`folder folder-${size}`}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      whileHover={animationsEnabled ? {
        y: -2,
        transition: { duration: 0.2 }
      } : {}}
      whileTap={animationsEnabled ? {
        scale: 0.95,
        transition: { duration: 0.1 }
      } : {}}
    >
      <div className="folder-container">
        <div className="folder-icon">
          <div className="folder-background">
            <div className="folder-grid">
              {getPreviewApps().map((app, index) => (
                <div key={app.path} className="folder-app-preview">
                  {app.icon ? (
                    <img src={app.icon} alt={app.name} />
                  ) : (
                    <div className="folder-app-emoji">
                      {app.category === 'Development' ? '💻' :
                       app.category === 'Graphics' ? '🎨' :
                       app.category === 'Productivity' ? '📝' :
                       app.category === 'Entertainment' ? '🎵' :
                       app.category === 'Utilities' ? '🔧' :
                       app.category === 'Communication' ? '💬' :
                       app.category === 'Internet' ? '🌐' : '📱'}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {isEditing ? (
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onBlur={handleNameSubmit}
            onKeyDown={handleKeyDown}
            className="folder-name-input"
            autoFocus
            maxLength={20}
          />
        ) : (
          <div className="folder-name">
            {folder.name}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Folder;