import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AppGrid from './AppGrid';
import './PaginatedAppGrid.css';

const PaginatedAppGrid = ({ 
  apps, 
  folders = [],
  onAppLaunch, 
  onFolderLaunch,
  onFolderRename,
  onCreateFolder,
  gridSize, 
  animationsEnabled, 
  onLongPressStart, 
  onLongPressEnd,
  appsPerPage 
}) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Calculate apps per page based on grid size and viewport
  const calculateAppsPerPage = () => {
    if (appsPerPage) return appsPerPage;
    
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Estimate grid dimensions based on grid size
    const gridSizes = {
      compact: { minWidth: 60, gap: 8 },
      small: { minWidth: 80, gap: 15 },
      medium: { minWidth: 100, gap: 20 },
      large: { minWidth: 120, gap: 20 }
    };
    
    const { minWidth, gap } = gridSizes[gridSize] || gridSizes.medium;
    
    // Calculate how many items can fit horizontally and vertically
    const availableWidth = Math.min(viewportWidth * 0.9, 1000); // Max width with some padding
    const availableHeight = viewportHeight * 0.6; // Available height for grid
    
    const itemsPerRow = Math.floor((availableWidth + gap) / (minWidth + gap));
    const maxRows = Math.floor((availableHeight + gap) / (minWidth + gap + 30)); // +30 for app name
    
    return Math.max(itemsPerRow * maxRows, 12); // Minimum 12 items per page
  };
  
  const dynamicAppsPerPage = calculateAppsPerPage();
  
  // Combine apps and folders for pagination
  const allItems = [...apps, ...folders];
  
  // Calculate pagination with priority filling
  const calculatePagination = () => {
    const totalItems = allItems.length;
    if (totalItems === 0) return { totalPages: 1, pages: [[]] };
    
    // Calculate how many full pages we can have
    const fullPages = Math.floor(totalItems / dynamicAppsPerPage);
    const remainingItems = totalItems % dynamicAppsPerPage;
    
    // If there are remaining items, we need one more page
    const totalPages = remainingItems > 0 ? fullPages + 1 : fullPages || 1;
    
    // Create pages array with items distributed to fill previous pages first
    const pages = [];
    for (let i = 0; i < totalPages; i++) {
      const startIndex = i * dynamicAppsPerPage;
      const endIndex = Math.min(startIndex + dynamicAppsPerPage, totalItems);
      pages.push(allItems.slice(startIndex, endIndex));
    }
    
    return { totalPages, pages };
  };
  
  const { totalPages, pages } = calculatePagination();

  // Get items for current page
  const currentItems = useMemo(() => {
    return pages[currentPage] || [];
  }, [pages, currentPage]);
  
  // Separate apps and folders for current page
  const currentApps = currentItems.filter(item => item.type !== 'folder');
  const currentFolders = currentItems.filter(item => item.type === 'folder');

  // Reset to first page when items change
  useEffect(() => {
    setCurrentPage(0);
  }, [allItems.length]);
  
  // Ensure current page is valid
  useEffect(() => {
    if (currentPage >= totalPages && totalPages > 0) {
      setCurrentPage(totalPages - 1);
    }
  }, [currentPage, totalPages]);
  
  // Recalculate apps per page on window resize
  useEffect(() => {
    const handleResize = () => {
      // Reset to first page when window size changes significantly
      // This ensures proper recalculation of items per page
      setCurrentPage(0);
    };
    
    let resizeTimeout;
    const debouncedResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(handleResize, 300);
    };
    
    window.addEventListener('resize', debouncedResize);
    return () => {
      window.removeEventListener('resize', debouncedResize);
      clearTimeout(resizeTimeout);
    };
  }, [gridSize]);

  // Navigation functions
  const goToNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (pageIndex) => {
    if (pageIndex >= 0 && pageIndex < totalPages) {
      setCurrentPage(pageIndex);
    }
  };

  // Touch/swipe handling
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      goToNextPage();
    } else if (isRightSwipe) {
      goToPrevPage();
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrevPage();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToNextPage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, totalPages]);

  // Ref for throttling trackpad gestures
  const lastSwipeTime = useRef(0);
  const swipeThrottleDelay = 300; // 300ms throttle

  // Trackpad gesture navigation (two-finger swipe)
  useEffect(() => {
    const handleWheel = (e) => {
      // Detect horizontal scrolling (two-finger swipe left/right)
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 30) {
        const now = Date.now();
        
        // Throttle to prevent multiple page changes from single swipe
        if (now - lastSwipeTime.current < swipeThrottleDelay) {
          return;
        }
        
        e.preventDefault();
        lastSwipeTime.current = now;
        
        if (e.deltaX > 0) {
          // Swipe left (deltaX positive) - go to next page
          setCurrentPage(prev => prev < totalPages - 1 ? prev + 1 : prev);
        } else {
          // Swipe right (deltaX negative) - go to previous page
          setCurrentPage(prev => prev > 0 ? prev - 1 : prev);
        }
      }
    };

    const gridContainer = document.querySelector('.grid-container');
    if (gridContainer) {
      gridContainer.addEventListener('wheel', handleWheel, { passive: false });
      return () => gridContainer.removeEventListener('wheel', handleWheel);
    }
  }, [totalPages]);

  // Animation variants
  const pageVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  const [direction, setDirection] = useState(0);

  const paginate = (newDirection) => {
    setDirection(newDirection);
    if (newDirection === 1) {
      goToNextPage();
    } else {
      goToPrevPage();
    }
  };

  if (apps.length === 0) {
    return (
      <AppGrid
        apps={[]}
        onAppLaunch={onAppLaunch}
        gridSize={gridSize}
        animationsEnabled={animationsEnabled}
        onLongPressStart={onLongPressStart}
        onLongPressEnd={onLongPressEnd}
      />
    );
  }

  return (
    <div className="paginated-app-grid">
      {/* Navigation arrows */}
      {totalPages > 1 && (
        <>
          <button
            className={`nav-arrow nav-arrow-left ${currentPage === 0 ? 'disabled' : ''}`}
            onClick={() => paginate(-1)}
            disabled={currentPage === 0}
            aria-label="Previous page"
          >
            ‹
          </button>
          <button
            className={`nav-arrow nav-arrow-right ${currentPage === totalPages - 1 ? 'disabled' : ''}`}
            onClick={() => paginate(1)}
            disabled={currentPage === totalPages - 1}
            aria-label="Next page"
          >
            ›
          </button>
        </>
      )}

      {/* App grid with swipe support */}
      <div 
        className="grid-container"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentPage}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="grid-page"
          >
            <AppGrid
              apps={currentApps}
              folders={currentFolders}
              onAppLaunch={onAppLaunch}
              onFolderLaunch={onFolderLaunch}
              onFolderRename={onFolderRename}
              onCreateFolder={onCreateFolder}
              gridSize={gridSize}
              animationsEnabled={animationsEnabled}
              onLongPressStart={onLongPressStart}
              onLongPressEnd={onLongPressEnd}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Page indicators */}
      {totalPages > 1 && (
        <div className="page-indicators">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              className={`page-indicator ${index === currentPage ? 'active' : ''}`}
              onClick={() => goToPage(index)}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Page info */}
      {totalPages > 1 && (
        <div className="page-info">
          <span>{currentPage + 1} of {totalPages}</span>
        </div>
      )}
    </div>
  );
};

export default PaginatedAppGrid;