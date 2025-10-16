import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './CustomCategories.css';

const CustomCategories = () => {
  const [customCategories, setCustomCategories] = useState({});
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryApps, setNewCategoryApps] = useState('');

  useEffect(() => {
    loadCustomCategories();
  }, []);

  const loadCustomCategories = async () => {
    try {
      if (window.electronAPI) {
        const categories = await window.electronAPI.getCustomCategories();
        setCustomCategories(categories);
      }
    } catch (error) {
      console.error('Error loading custom categories:', error);
    }
  };

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) return;
    
    const apps = newCategoryApps.split(',').map(app => app.trim()).filter(app => app);
    
    try {
      if (window.electronAPI) {
        const updatedCategories = await window.electronAPI.addCustomCategory(newCategoryName.trim(), apps);
        setCustomCategories(updatedCategories);
        setNewCategoryName('');
        setNewCategoryApps('');
        setIsAddingCategory(false);
      }
    } catch (error) {
      console.error('Error adding custom category:', error);
    }
  };

  const handleUpdateCategory = async () => {
    if (!editingCategory || !newCategoryName.trim()) return;
    
    const apps = newCategoryApps.split(',').map(app => app.trim()).filter(app => app);
    
    try {
      if (window.electronAPI) {
        const updatedCategories = await window.electronAPI.updateCustomCategory(
          editingCategory,
          newCategoryName.trim(),
          apps
        );
        setCustomCategories(updatedCategories);
        setEditingCategory(null);
        setNewCategoryName('');
        setNewCategoryApps('');
      }
    } catch (error) {
      console.error('Error updating custom category:', error);
    }
  };

  const handleRemoveCategory = async (categoryName) => {
    try {
      if (window.electronAPI) {
        const updatedCategories = await window.electronAPI.removeCustomCategory(categoryName);
        setCustomCategories(updatedCategories);
      }
    } catch (error) {
      console.error('Error removing custom category:', error);
    }
  };

  const startEditing = (categoryName) => {
    setEditingCategory(categoryName);
    setNewCategoryName(categoryName);
    setNewCategoryApps(customCategories[categoryName].join(', '));
    setIsAddingCategory(false);
  };

  const cancelEditing = () => {
    setEditingCategory(null);
    setIsAddingCategory(false);
    setNewCategoryName('');
    setNewCategoryApps('');
  };

  return (
    <div className="custom-categories">
      <div className="custom-categories-header">
        <h3>Custom Categories</h3>
        <button
          className="add-category-btn"
          onClick={() => setIsAddingCategory(true)}
          disabled={isAddingCategory || editingCategory}
        >
          + Add Category
        </button>
      </div>

      <div className="categories-list">
        <AnimatePresence>
          {Object.entries(customCategories).map(([categoryName, apps]) => (
            <motion.div
              key={categoryName}
              className="category-item"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {editingCategory === categoryName ? (
                <div className="category-edit-form">
                  <input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="Category name"
                    className="category-name-input"
                  />
                  <input
                    type="text"
                    value={newCategoryApps}
                    onChange={(e) => setNewCategoryApps(e.target.value)}
                    placeholder="App names (comma separated)"
                    className="category-apps-input"
                  />
                  <div className="category-actions">
                    <button className="save-btn" onClick={handleUpdateCategory}>
                      Save
                    </button>
                    <button className="cancel-btn" onClick={cancelEditing}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="category-display">
                  <div className="category-info">
                    <h4 className="category-name">{categoryName}</h4>
                    <p className="category-apps">{apps.join(', ')}</p>
                  </div>
                  <div className="category-actions">
                    <button
                      className="edit-btn"
                      onClick={() => startEditing(categoryName)}
                      disabled={isAddingCategory || editingCategory}
                    >
                      Edit
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => handleRemoveCategory(categoryName)}
                      disabled={isAddingCategory || editingCategory}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isAddingCategory && (
          <motion.div
            className="category-item add-category-form"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="category-edit-form">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Category name"
                className="category-name-input"
                autoFocus
              />
              <input
                type="text"
                value={newCategoryApps}
                onChange={(e) => setNewCategoryApps(e.target.value)}
                placeholder="App names (comma separated)"
                className="category-apps-input"
              />
              <div className="category-actions">
                <button className="save-btn" onClick={handleAddCategory}>
                  Add
                </button>
                <button className="cancel-btn" onClick={cancelEditing}>
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {Object.keys(customCategories).length === 0 && !isAddingCategory && (
        <div className="no-categories">
          <p>No custom categories yet. Click "Add Category" to create one.</p>
        </div>
      )}
    </div>
  );
};

export default CustomCategories;