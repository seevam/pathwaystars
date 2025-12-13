import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import './Page.css';
import './Community.css';

const Community = () => {
  const [selectedTab, setSelectedTab] = useState('showcase');

  const studentShowcase = [
    { name: 'Emma, age 10', discovery: 'First Moon Observation', image: '🌙', description: 'I saw the craters on the Moon with my new telescope!' },
    { name: 'Liam, age 12', discovery: 'Jupiter and its Moons', image: '♃', description: 'Spotted Jupiter and three of its moons last night!' },
    { name: 'Sophia, age 9', discovery: 'Orion Constellation', image: '⭐', description: 'Found Orion\'s belt all by myself!' },
    { name: 'Noah, age 11', discovery: 'Built My Telescope', image: '🔭', description: 'Finished building my telescope with my dad!' }
  ];

  const parentResources = [
    { title: 'Getting Started Guide', icon: '📖', description: 'Help your child begin their astronomy journey' },
    { title: 'Safety Guidelines', icon: '⚠️', description: 'Important safety tips for stargazing' },
    { title: 'Viewing Tips', icon: '💡', description: 'How to make the most of telescope time' },
    { title: 'FAQs for Parents', icon: '❓', description: 'Common questions answered' }
  ];

  const teacherResources = [
    { title: 'Classroom Edition', icon: '🏫', description: 'Resources for teachers and schools' },
    { title: 'Lesson Plans', icon: '📚', description: 'Ready-to-use astronomy lessons' },
    { title: 'Group Activities', icon: '👥', description: 'Fun activities for the whole class' },
    { title: 'Assessment Tools', icon: '📊', description: 'Track student progress' }
  ];

  return (
    <main className="page community-page">
      <div className="container">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>👥 Community</h1>
          <p className="page-subtitle">
            Connect with other young astronomers and share your discoveries
          </p>
        </motion.div>

        <div className="community-tabs">
          <button
            className={`tab-btn ${selectedTab === 'showcase' ? 'active' : ''}`}
            onClick={() => setSelectedTab('showcase')}
          >
            📸 Student Showcase
          </button>
          <button
            className={`tab-btn ${selectedTab === 'parents' ? 'active' : ''}`}
            onClick={() => setSelectedTab('parents')}
          >
            👨‍👩‍👧‍👦 Parent Resources
          </button>
          <button
            className={`tab-btn ${selectedTab === 'teachers' ? 'active' : ''}`}
            onClick={() => setSelectedTab('teachers')}
          >
            👨‍🏫 Teacher Hub
          </button>
        </div>

        {selectedTab === 'showcase' && (
          <motion.div
            className="showcase-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {studentShowcase.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="showcase-card">
                  <div className="showcase-image">{item.image}</div>
                  <h3>{item.discovery}</h3>
                  <p className="showcase-author">{item.name}</p>
                  <p className="showcase-description">{item.description}</p>
                  <Button variant="secondary">👏 Great Job!</Button>
                </Card>
              </motion.div>
            ))}

            <Card className="share-your-own">
              <h3>✨ Share Your Discovery!</h3>
              <p>Have you observed something amazing? Share it with the community!</p>
              <Button variant="primary">Submit Your Discovery</Button>
              <p className="safety-note">
                <small>All submissions are reviewed by our team to ensure a safe, positive environment.</small>
              </p>
            </Card>
          </motion.div>
        )}

        {selectedTab === 'parents' && (
          <motion.div
            className="resources-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="welcome-card">
              <h2>Welcome Parents!</h2>
              <p>
                Thank you for supporting your child's interest in astronomy! We've created
                resources to help you guide them on their journey to the stars.
              </p>
            </Card>

            {parentResources.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="resource-card" hover={true}>
                  <div className="resource-icon">{resource.icon}</div>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                  <Button variant="secondary">Learn More</Button>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {selectedTab === 'teachers' && (
          <motion.div
            className="resources-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="welcome-card">
              <h2>Welcome Educators!</h2>
              <p>
                Bring the wonder of astronomy to your classroom! Our Classroom Edition
                provides everything you need to teach space science in an engaging way.
              </p>
            </Card>

            {teacherResources.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="resource-card" hover={true}>
                  <div className="resource-icon">{resource.icon}</div>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                  <Button variant="secondary">Explore</Button>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </main>
  );
};

export default Community;
