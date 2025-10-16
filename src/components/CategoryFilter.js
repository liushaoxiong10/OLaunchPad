import React from 'react';
import { motion } from 'framer-motion';
import './CategoryFilter.css';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  const categoryIcons = {
    'All': '📱',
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
    'Weather': '🌤️',
    'Other': '📦'
  };

  return (
    <motion.div
      className="category-filter"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      <div className="category-scroll">
        {categories.map((category, index) => (
          <motion.button
            key={category}
            className={`category-btn ${
              selectedCategory === category ? 'active' : ''
            }`}
            onClick={() => onCategoryChange(category)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="category-icon">
              {categoryIcons[category] || categoryIcons['Other']}
            </span>
            <span className="category-name">{category}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default CategoryFilter;