import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import ProgressBar from '../common/ProgressBar';
import './TopicCard.css';

const TopicCard = ({ topic, onClick, index }) => {
  const difficultyColors = {
    beginner: '#4caf50',
    intermediate: '#ff9800',
    advanced: '#f44336'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Card hover={true} onClick={onClick} className="topic-card">
        <span
          className="difficulty-badge"
          style={{ backgroundColor: difficultyColors[topic.difficulty] }}
        >
          {topic.difficulty}
        </span>
        <div className="topic-icon">{topic.icon}</div>
        <h3>{topic.title}</h3>
        <p className="topic-description">{topic.description}</p>
        <ProgressBar progress={topic.progress} showLabel={true} />
        <div className="topic-lessons">
          <strong>Lessons ({topic.lessons.length}):</strong>
          <ul>
            {topic.lessons.slice(0, 3).map((lesson, idx) => (
              <li key={idx}>{lesson}</li>
            ))}
            {topic.lessons.length > 3 && <li>+ {topic.lessons.length - 3} more...</li>}
          </ul>
        </div>
      </Card>
    </motion.div>
  );
};

export default TopicCard;
