import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import Button from '../common/Button';
import { constellations } from '../../data/planetData';
import './ConstellationFinder.css';

const ConstellationFinder = () => {
  const [selectedConstellation, setSelectedConstellation] = useState(constellations[0]);
  const [connectedStars, setConnectedStars] = useState([]);
  const [isComplete, setIsComplete] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (canvasRef.current) {
      drawStars();
      if (connectedStars.length > 1) {
        drawConnections();
      }
    }
  }, [connectedStars]);

  const drawStars = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background stars (decorative)
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.fillRect(x, y, 1, 1);
    }
  };

  const drawConnections = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#4fc3f7';
    ctx.lineWidth = 2;

    for (let i = 0; i < connectedStars.length - 1; i++) {
      const star1 = selectedConstellation.stars[connectedStars[i]];
      const star2 = selectedConstellation.stars[connectedStars[i + 1]];

      ctx.beginPath();
      ctx.moveTo(star1.x, star1.y);
      ctx.lineTo(star2.x, star2.y);
      ctx.stroke();
    }
  };

  const handleStarClick = (starIndex) => {
    if (isComplete) return;

    if (connectedStars.includes(starIndex)) return;

    const newConnected = [...connectedStars, starIndex];
    setConnectedStars(newConnected);

    if (newConnected.length === selectedConstellation.stars.length) {
      setIsComplete(true);
    }
  };

  const handleReset = () => {
    setConnectedStars([]);
    setIsComplete(false);
    drawStars();
  };

  const handleChangeConstellation = (constellation) => {
    setSelectedConstellation(constellation);
    handleReset();
  };

  return (
    <Card className="constellation-finder">
      <h2>⭐ Interactive Constellation Finder</h2>
      <p className="finder-subtitle">
        Connect the stars in order to complete the constellation!
      </p>

      <div className="constellation-selector">
        {constellations.map((constellation) => (
          <button
            key={constellation.id}
            className={`constellation-option ${
              selectedConstellation.id === constellation.id ? 'active' : ''
            }`}
            onClick={() => handleChangeConstellation(constellation)}
          >
            {constellation.name}
            <span className="difficulty-tag">{constellation.difficulty}</span>
          </button>
        ))}
      </div>

      <div className="star-map-container">
        <canvas
          ref={canvasRef}
          width={500}
          height={400}
          className="star-canvas"
        />
        <div className="star-points">
          {selectedConstellation.stars.map((star, index) => (
            <motion.div
              key={index}
              className={`star-point ${
                connectedStars.includes(index) ? 'connected' : ''
              }`}
              style={{ left: `${star.x}px`, top: `${star.y}px` }}
              onClick={() => handleStarClick(index)}
              whileHover={{ scale: 1.5 }}
              whileTap={{ scale: 0.9 }}
            >
              <span className="star-label">{star.name}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="finder-status">
        {isComplete ? (
          <motion.div
            className="completion-message"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <h3>🎉 Congratulations!</h3>
            <p>You've completed the {selectedConstellation.name} constellation!</p>
            <p className="fun-fact">
              <strong>Fun Fact:</strong> {selectedConstellation.funFact}
            </p>
            <Button variant="primary" onClick={handleReset}>
              Try Again
            </Button>
          </motion.div>
        ) : (
          <div className="progress-message">
            <p>
              Stars connected: {connectedStars.length} / {selectedConstellation.stars.length}
            </p>
            <p className="hint">
              Season: {selectedConstellation.season} | Difficulty: {selectedConstellation.difficulty}
            </p>
            {connectedStars.length > 0 && (
              <Button variant="secondary" onClick={handleReset}>
                Reset
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default ConstellationFinder;
