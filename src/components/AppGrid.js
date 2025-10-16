import React from 'react';
import { motion } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import AppIcon from './AppIcon';
import Folder from './Folder';
import './AppGrid.css';

const AppGrid = ({ 
  apps, 
  folders, 
  onAppLaunch, 
  onFolderLaunch, 
  onFolderRename, 
  onCreateFolder, 
  gridSize, 
  animationsEnabled, 
  onLongPressStart, 
  onLongPressEnd 
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: animationsEnabled ? 0.05 : 0,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 20
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24
      }
    }
  };

  const handleDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    
    if (!destination) return;
    
    // Check if dropped on another app to create folder
    if (destination.droppableId.startsWith('app-') && source.droppableId === 'grid') {
      const sourceApp = apps.find(app => app.path === draggableId);
      const targetAppId = destination.droppableId.replace('app-', '');
      const targetApp = apps.find(app => app.path === targetAppId);
      
      if (sourceApp && targetApp && sourceApp.path !== targetApp.path) {
        onCreateFolder(sourceApp, targetApp);
      }
    }
  };

  // Combine apps and folders for display
  const allItems = [...apps, ...folders];

  if (allItems.length === 0) {
    return (
      <div className="app-grid-empty">
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="empty-icon">📱</div>
          <p>No applications found</p>
        </motion.div>
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="grid" direction="horizontal">
        {(provided) => (
          <motion.div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`app-grid grid-${gridSize}`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {allItems.map((item, index) => {
              const isFolder = item.type === 'folder';
              const itemId = isFolder ? item.id : item.path;
              
              return (
                <Draggable key={itemId} draggableId={itemId} index={index}>
                  {(provided, snapshot) => (
                    <motion.div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`app-grid-item ${snapshot.isDragging ? 'dragging' : ''}`}
                      variants={animationsEnabled ? itemVariants : {}}
                      whileHover={animationsEnabled && !snapshot.isDragging ? { 
                        scale: 1.05,
                        transition: { duration: 0.2 }
                      } : {}}
                      whileTap={animationsEnabled ? { 
                        scale: 0.95,
                        transition: { duration: 0.1 }
                      } : {}}
                    >
                      {isFolder ? (
                        <Droppable droppableId={`app-${item.id}`} type="app">
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.droppableProps}
                              className={`folder-drop-zone ${snapshot.isDraggingOver ? 'drag-over' : ''}`}
                            >
                              <Folder
                                folder={item}
                                onLaunch={() => onFolderLaunch(item)}
                                onRename={onFolderRename}
                                size={gridSize}
                                animationsEnabled={animationsEnabled}
                              />
                              {provided.placeholder}
                            </div>
                          )}
                        </Droppable>
                      ) : (
                        <Droppable droppableId={`app-${item.path}`} type="app">
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.droppableProps}
                              className={`app-drop-zone ${snapshot.isDraggingOver ? 'drag-over' : ''}`}
                            >
                              <AppIcon
                                app={item}
                                onLaunch={() => onAppLaunch(item)}
                                size={gridSize}
                                animationsEnabled={animationsEnabled}
                                onLongPressStart={onLongPressStart}
                                onLongPressEnd={onLongPressEnd}
                              />
                              {provided.placeholder}
                            </div>
                          )}
                        </Droppable>
                      )}
                    </motion.div>
                  )}
                </Draggable>
              );
            })}
            {provided.placeholder}
          </motion.div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default AppGrid;