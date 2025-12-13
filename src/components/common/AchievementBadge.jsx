import React from 'react';
import { motion } from 'framer-motion';
import './AchievementBadge.css';

const AchievementBadge = ({ achievement, unlocked = false, size = 'medium' }) => {
  return (
    <motion.div
      className={`achievement-badge ${size} ${unlocked ? 'unlocked' : 'locked'}`}
      whileHover={unlocked ? { scale: 1.1 } : {}}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <div className="achievement-icon">
        {unlocked ? achievement.icon : '🔒'}
      </div>
      <div className="achievement-info">
        <h4 className="achievement-title">
          {unlocked ? achievement.title : '???'}
        </h4>
        <p className="achievement-description">
          {unlocked ? achievement.description : 'Keep exploring to unlock!'}
        </p>
        {unlocked && (
          <span className="achievement-points">+{achievement.points} pts</span>
        )}
      </div>
    </motion.div>
  );
};

export default AchievementBadge;
