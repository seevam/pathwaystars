import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../common/Card';
import { planets } from '../../data/planetData';
import './VirtualTour.css';

const VirtualTour = () => {
  const [selectedPlanet, setSelectedPlanet] = useState(null);

  return (
    <Card className="virtual-tour">
      <h2>🌍 Virtual Solar System Tour</h2>
      <p className="tour-subtitle">
        Click on each celestial body to learn more about it!
      </p>

      <div className="planet-selector">
        {planets.map((planet) => (
          <motion.button
            key={planet.id}
            className={`planet-btn ${selectedPlanet?.id === planet.id ? 'active' : ''}`}
            onClick={() => setSelectedPlanet(planet)}
            whileHover={{ scale: 1.15, y: -5 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: `linear-gradient(135deg, ${planet.color}55, ${planet.color}88)`
            }}
          >
            <span className="planet-symbol">{planet.symbol}</span>
            <span className="planet-name">{planet.name}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {selectedPlanet && (
          <motion.div
            key={selectedPlanet.id}
            className="planet-info"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="planet-header">
              <span className="planet-symbol-large">{selectedPlanet.symbol}</span>
              <div>
                <h3>{selectedPlanet.name}</h3>
                <span className="planet-type">{selectedPlanet.type}</span>
              </div>
            </div>
            <p className="planet-description">{selectedPlanet.description}</p>
            <div className="planet-facts">
              <h4>✨ Fun Facts:</h4>
              <ul>
                {selectedPlanet.facts.map((fact, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    {fact}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!selectedPlanet && (
        <div className="tour-prompt">
          <p>👆 Select a planet or the Sun to start your tour!</p>
        </div>
      )}
    </Card>
  );
};

export default VirtualTour;
