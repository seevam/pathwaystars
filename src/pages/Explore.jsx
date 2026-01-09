import React from 'react';
import { motion } from 'framer-motion';
import VirtualTour from '../components/explore/VirtualTour';
import ConstellationFinder from '../components/explore/ConstellationFinder';
import SkyWidget from '../components/explore/SkyWidget';
import './Page.css';
import './Explore.css';

const Explore = () => {
  return (
    <main className="page explore-page">
      <div className="container">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>🌌 Explore the Universe</h1>
          <p className="page-subtitle">
            Interactive space exploration and real-time sky guide
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <VirtualTour />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <ConstellationFinder />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <SkyWidget />
        </motion.div>
      </div>
    </main>
  );
};

export default Explore;
