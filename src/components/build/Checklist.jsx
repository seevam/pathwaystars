import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import './Checklist.css';

const Checklist = ({ items, checkedItems, onToggle }) => {
  const completionPercentage = Math.round((checkedItems.length / items.length) * 100);

  return (
    <Card className="checklist-card">
      <h3>📋 Materials Checklist</h3>
      <p className="checklist-subtitle">
        Make sure you have everything before you start!
      </p>

      <div className="progress-section">
        <div className="progress-info">
          <span>Progress</span>
          <span className="progress-percentage">{completionPercentage}%</span>
        </div>
        <div className="progress-bar-track">
          <motion.div
            className="progress-bar-fill"
            initial={{ width: 0 }}
            animate={{ width: `${completionPercentage}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="items-count">
          {checkedItems.length} of {items.length} items gathered
        </p>
      </div>

      <ul className="checklist-items">
        {items.map((item, index) => (
          <motion.li
            key={index}
            className={`checklist-item ${checkedItems.includes(index) ? 'checked' : ''}`}
            onClick={() => onToggle(index)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="checkbox">
              {checkedItems.includes(index) && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  ✓
                </motion.span>
              )}
            </div>
            <span className="item-text">{item}</span>
          </motion.li>
        ))}
      </ul>

      {completionPercentage === 100 && (
        <motion.div
          className="completion-message"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          🎉 Great! You have all the materials. Ready to start building!
        </motion.div>
      )}
    </Card>
  );
};

export default Checklist;
