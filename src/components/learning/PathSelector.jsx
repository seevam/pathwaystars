import React from 'react';
import { motion } from 'framer-motion';
import './PathSelector.css';

const PathSelector = ({ currentPath, onPathChange, paths }) => {
  return (
    <div className="path-selector">
      {Object.values(paths).map((path) => (
        <motion.button
          key={path.id}
          className={`path-button ${currentPath === path.id ? 'active' : ''}`}
          onClick={() => onPathChange(path.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="path-icon">{path.icon}</span>
          <div className="path-info">
            <h3>{path.name}</h3>
            <span className="age-range">{path.ageRange}</span>
          </div>
        </motion.button>
      ))}
    </div>
  );
};

export default PathSelector;
