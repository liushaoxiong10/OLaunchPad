import React from 'react';
import { motion } from 'framer-motion';
import CustomCategories from './CustomCategories';
import './Settings.css';

const Settings = ({ settings, onSettingsChange, onClose }) => {
  // Language translations
  const translations = {
    en: {
      settings: 'Settings',
      theme: 'Theme',
      dark: 'Dark',
      light: 'Light',
      gridSize: 'Grid Size',
      compact: 'Compact',
      small: 'Small',
      medium: 'Medium',
      large: 'Large',
      showCategories: 'Show Categories',
      animations: 'Animations',
      language: 'Language',
      customCategories: 'Custom Categories',
      closeSettings: 'Close settings',
      toggleLaunchpad: 'Press F4 to toggle Launchpad',

      pressEsc: 'Press Esc to close',
      hide: 'Hide',
      show: 'Show',
      disable: 'Disable',
      enable: 'Enable'
    },
    zh: {
      settings: '设置',
      theme: '主题',
      dark: '深色',
      light: '浅色',
      gridSize: '网格大小',
      compact: '紧凑',
      small: '小',
      medium: '中',
      large: '大',
      showCategories: '显示分类',
      animations: '动画',
      language: '语言',
      customCategories: '自定义分类',
      closeSettings: '关闭设置',
      toggleLaunchpad: '按 F4 切换启动台',

      pressEsc: '按 Esc 关闭',
      hide: '隐藏',
      show: '显示',
      disable: '禁用',
      enable: '启用'
    }
  };

  const t = translations[settings.language] || translations.en;

  const handleSettingChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: value
    });
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <motion.div
      className="settings-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <motion.div
        className="settings-modal"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="settings-header">
          <h2>{t.settings}</h2>
          <button
            className="close-button"
            onClick={onClose}
            aria-label={t.closeSettings}
          >
            ✕
          </button>
        </div>

        <div className="settings-content">
          {/* Theme Setting */}
          <div className="setting-group">
            <label className="setting-label">
              <span className="setting-icon">🎨</span>
              {t.theme}
            </label>
            <div className="setting-options">
              <button
                className={`option-btn ${settings.theme === 'dark' ? 'active' : ''}`}
                onClick={() => handleSettingChange('theme', 'dark')}
              >
                🌙 {t.dark}
              </button>
              <button
                className={`option-btn ${settings.theme === 'light' ? 'active' : ''}`}
                onClick={() => handleSettingChange('theme', 'light')}
              >
                ☀️ {t.light}
              </button>
            </div>
          </div>

          {/* Grid Size Setting */}
          <div className="setting-group">
            <label className="setting-label">
              <span className="setting-icon">📐</span>
              {t.gridSize}
            </label>
            <div className="setting-options">
              <button
                className={`option-btn ${settings.gridSize === 'compact' ? 'active' : ''}`}
                onClick={() => handleSettingChange('gridSize', 'compact')}
              >
                {t.compact}
              </button>
              <button
                className={`option-btn ${settings.gridSize === 'small' ? 'active' : ''}`}
                onClick={() => handleSettingChange('gridSize', 'small')}
              >
                {t.small}
              </button>
              <button
                className={`option-btn ${settings.gridSize === 'medium' ? 'active' : ''}`}
                onClick={() => handleSettingChange('gridSize', 'medium')}
              >
                {t.medium}
              </button>
              <button
                className={`option-btn ${settings.gridSize === 'large' ? 'active' : ''}`}
                onClick={() => handleSettingChange('gridSize', 'large')}
              >
                {t.large}
              </button>
            </div>
          </div>

          {/* Show Categories Setting */}
          <div className="setting-group">
            <label className="setting-label">
              <span className="setting-icon">📂</span>
              {t.showCategories}
            </label>
            <div className="setting-toggle">
              <button
                className={`toggle-btn ${settings.showCategories ? 'active' : ''}`}
                onClick={() => handleSettingChange('showCategories', !settings.showCategories)}
                aria-label={`${settings.showCategories ? t.hide : t.show} categories`}
              >
                <div className="toggle-slider" />
              </button>
            </div>
          </div>

          {/* Animations Setting */}
          <div className="setting-group">
            <label className="setting-label">
              <span className="setting-icon">✨</span>
              {t.animations}
            </label>
            <div className="setting-toggle">
              <button
                className={`toggle-btn ${settings.animationsEnabled ? 'active' : ''}`}
                onClick={() => handleSettingChange('animationsEnabled', !settings.animationsEnabled)}
                aria-label={`${settings.animationsEnabled ? t.disable : t.enable} animations`}
              >
                <div className="toggle-slider" />
              </button>
            </div>
          </div>

          {/* Language Setting */}
          <div className="setting-group">
            <label className="setting-label">
              <span className="setting-icon">🌐</span>
              {t.language}
            </label>
            <div className="setting-options">
              <button
                className={`option-btn ${settings.language === 'en' ? 'active' : ''}`}
                onClick={() => handleSettingChange('language', 'en')}
              >
                🇺🇸 English
              </button>
              <button
                className={`option-btn ${settings.language === 'zh' ? 'active' : ''}`}
                onClick={() => handleSettingChange('language', 'zh')}
              >
                🇨🇳 中文
              </button>
            </div>
          </div>

          {/* Custom Categories */}
          <div className="setting-group custom-categories-section">
            <label className="setting-label">
              <span className="setting-icon">🏷️</span>
              {t.customCategories}
            </label>
            <CustomCategories />
          </div>
        </div>

        <div className="settings-footer">
          <div className="settings-info">
            <p dangerouslySetInnerHTML={{ __html: t.toggleLaunchpad.replace('F4', '<kbd>F4</kbd>') }} />

            <p dangerouslySetInnerHTML={{ __html: t.pressEsc.replace('Esc', '<kbd>Esc</kbd>') }} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Settings;