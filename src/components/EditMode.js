import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import AppIcon from './AppIcon';
import './EditMode.css';

const EditMode = ({ apps, categories, onUpdateAppCategory, onExit, animationsEnabled }) => {
  const [draggedApp, setDraggedApp] = useState(null);
  const [categorizedApps, setCategorizedApps] = useState({});

  useEffect(() => {
    // Group apps by category
    const grouped = {};
    categories.forEach(category => {
      grouped[category] = apps.filter(app => app.category === category);
    });
    // Add uncategorized apps
    grouped['Uncategorized'] = apps.filter(app => !categories.includes(app.category));
    setCategorizedApps(grouped);
  }, [apps, categories]);

  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    
    if (!destination) return;
    
    const sourceCategory = source.droppableId;
    const destCategory = destination.droppableId;
    
    if (sourceCategory === destCategory) return;
    
    // Find the app being moved
    const app = apps.find(a => `${a.name}-${a.path}` === draggableId);
    if (app) {
      onUpdateAppCategory(app, destCategory === 'Uncategorized' ? 'Other' : destCategory);
    }
  };

  const handleDragStart = (start) => {
    const app = apps.find(a => `${a.name}-${a.path}` === start.draggableId);
    setDraggedApp(app);
  };

  return (
    <motion.div
      className="edit-mode-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="edit-mode-header">
        <h2>Edit App Categories</h2>
        <p>Drag apps between categories to organize them</p>
        <button className="done-btn" onClick={onExit}>
          Done
        </button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd} onDragStart={handleDragStart}>
        <div className="edit-mode-content">
          {Object.entries(categorizedApps).map(([category, categoryApps]) => (
            <motion.div
              key={category}
              className="category-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="category-header">
                <h3>{category}</h3>
                <span className="app-count">{categoryApps.length}</span>
              </div>
              
              <Droppable droppableId={category}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`category-drop-zone ${
                      snapshot.isDraggingOver ? 'drag-over' : ''
                    }`}
                  >
                    <div className="category-apps">
                      {categoryApps.map((app, index) => (
                        <Draggable
                          key={`${app.name}-${app.path}`}
                          draggableId={`${app.name}-${app.path}`}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`draggable-app ${
                                snapshot.isDragging ? 'dragging' : ''
                              }`}
                            >
                              <AppIcon
                                app={app}
                                onLaunch={() => {}} // Disable launch in edit mode
                                size="small"
                                animationsEnabled={false}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))}
                    </div>
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </motion.div>
          ))}
        </div>
      </DragDropContext>
    </motion.div>
  );
};

export default EditMode;