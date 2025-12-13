import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PathSelector from '../components/learning/PathSelector';
import TopicCard from '../components/learning/TopicCard';
import LessonModal from '../components/learning/LessonModal';
import AchievementBadge from '../components/common/AchievementBadge';
import { learningPaths } from '../data/learningContent';
import { achievements } from '../data/achievements';
import './Page.css';
import './Learning.css';

const Learning = () => {
  const [currentPath, setCurrentPath] = useState('beginner');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [topicProgress, setTopicProgress] = useState({});

  const currentPathData = learningPaths[currentPath];

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
    setIsModalOpen(true);
  };

  const handleLessonComplete = (topicId, score) => {
    setTopicProgress({
      ...topicProgress,
      [topicId]: Math.min((topicProgress[topicId] || 0) + 25, 100)
    });
  };

  const learningAchievements = achievements.filter(a => a.category === 'learning');

  // Update topic progress
  const topicsWithProgress = currentPathData.topics.map(topic => ({
    ...topic,
    progress: topicProgress[topic.id] || 0
  }));

  return (
    <main className="page learning-page">
      <div className="container">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>🌟 Learning Hub</h1>
          <p className="page-subtitle">
            Choose your learning path and start exploring the universe
          </p>
        </motion.div>

        <PathSelector
          currentPath={currentPath}
          onPathChange={setCurrentPath}
          paths={learningPaths}
        />

        <motion.div
          className="path-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2>{currentPathData.icon} {currentPathData.name}</h2>
          <p>{currentPathData.description}</p>
        </motion.div>

        <div className="topics-grid">
          {topicsWithProgress.map((topic, index) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              onClick={() => handleTopicClick(topic)}
              index={index}
            />
          ))}
        </div>

        <section className="achievements-section">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            🏆 Learning Achievements
          </motion.h2>
          <div className="achievements-grid">
            {learningAchievements.map((achievement, index) => (
              <AchievementBadge
                key={achievement.id}
                achievement={achievement}
                unlocked={achievement.unlocked}
                size="medium"
              />
            ))}
          </div>
        </section>
      </div>

      <LessonModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        topic={selectedTopic}
        onComplete={handleLessonComplete}
      />
    </main>
  );
};

export default Learning;
