import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './AppIcon.css';

const AppIcon = ({ app, onLaunch, size, animationsEnabled, onLongPressStart, onLongPressEnd }) => {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setIsLoading(false);
  };

  const handleClick = () => {
    onLaunch(app);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onLaunch(app);
    }
  };

  const handleMouseDown = () => {
    if (onLongPressStart) {
      onLongPressStart();
    }
  };

  const handleMouseUp = () => {
    if (onLongPressEnd) {
      onLongPressEnd();
    }
  };

  const handleTouchStart = () => {
    if (onLongPressStart) {
      onLongPressStart();
    }
  };

  const handleTouchEnd = () => {
    if (onLongPressEnd) {
      onLongPressEnd();
    }
  };

  const getDefaultIcon = () => {
    const categoryIcons = {
      'Development': '💻',
      'Graphics': '🎨',
      'Productivity': '📝',
      'Entertainment': '🎵',
      'Utilities': '🔧',
      'Communication': '💬',
      'Internet': '🌐',
      'Games': '🎮',
      'Education': '📚',
      'Finance': '💰',
      'Health': '🏥',
      'News': '📰',
      'Photo': '📷',
      'Social': '👥',
      'Travel': '✈️',
      'Weather': '🌤️'
    };
    
    return categoryIcons[app.category] || '📱';
  };

  const truncateName = (name, maxLength = 12) => {
    if (name.length <= maxLength) return name;
    return name.substring(0, maxLength - 1) + '…';
  };

  return (
    <motion.div
      className={`app-icon app-icon-${size}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      tabIndex={0}
      role="button"
      aria-label={`Launch ${app.name}`}
      whileHover={animationsEnabled ? {
        y: -2,
        transition: { duration: 0.2 }
      } : {}}
      whileTap={animationsEnabled ? {
        scale: 0.95,
        transition: { duration: 0.1 }
      } : {}}
    >
      <div className="app-icon-container">
        <div className="app-icon-image">
          {app.icon && !imageError ? (
            <>
              {isLoading && (
                <div className="app-icon-placeholder">
                  <span className="app-icon-emoji">{getDefaultIcon()}</span>
                </div>
              )}
              <img
                src={app.icon}
                alt={app.name}
                onLoad={handleImageLoad}
                onError={handleImageError}
                style={{ display: isLoading ? 'none' : 'block' }}
              />
            </>
          ) : (
            <div className="app-icon-placeholder">
              <span className="app-icon-emoji">{getDefaultIcon()}</span>
            </div>
          )}
        </div>
        
        <div className="app-icon-name">
          {truncateName(app.name)}
        </div>
      </div>
      
      <div className="app-icon-tooltip">
        {app.name}
        {app.category && (
          <div className="app-icon-category">{app.category}</div>
        )}
      </div>
    </motion.div>
  );
};

export default AppIcon;