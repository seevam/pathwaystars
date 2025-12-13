import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import './SkyWidget.css';

const SkyWidget = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [moonPhase, setMoonPhase] = useState('');

  useEffect(() => {
    calculateMoonPhase();
  }, [currentDate]);

  const calculateMoonPhase = () => {
    // Simplified moon phase calculation
    const date = currentDate;
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    let c = 0;
    let e = 0;
    let jd = 0;
    let b = 0;

    if (month < 3) {
      c = year - 1;
      e = month + 12;
    } else {
      c = year;
      e = month;
    }

    jd = Math.floor(365.25 * (c + 4716)) + Math.floor(30.6001 * (e + 1)) + day - 1524.5;
    b = (jd - 2451550.1) / 29.530588853;
    b = b - Math.floor(b);

    const phase = Math.round(b * 8);

    const phases = [
      { name: 'New Moon', emoji: '🌑' },
      { name: 'Waxing Crescent', emoji: '🌒' },
      { name: 'First Quarter', emoji: '🌓' },
      { name: 'Waxing Gibbous', emoji: '🌔' },
      { name: 'Full Moon', emoji: '🌕' },
      { name: 'Waning Gibbous', emoji: '🌖' },
      { name: 'Last Quarter', emoji: '🌗' },
      { name: 'Waning Crescent', emoji: '🌘' }
    ];

    setMoonPhase(phases[phase] || phases[0]);
  };

  const visiblePlanets = [
    { name: 'Venus', visible: true, bestTime: 'Evening', emoji: '♀️' },
    { name: 'Jupiter', visible: true, bestTime: 'Late Night', emoji: '♃' },
    { name: 'Saturn', visible: false, bestTime: 'Not visible', emoji: '♄' },
    { name: 'Mars', visible: true, bestTime: 'Before Dawn', emoji: '♂️' }
  ];

  const upcomingEvents = [
    { date: '2024-01-20', event: 'Full Moon', icon: '🌕' },
    { date: '2024-02-04', event: 'New Moon', icon: '🌑' },
    { date: '2024-02-15', event: 'Jupiter at Opposition', icon: '♃' },
    { date: '2024-03-05', event: 'Mars Conjunction', icon: '♂️' }
  ];

  return (
    <div className="sky-widget-grid">
      <Card className="sky-widget tonight-sky">
        <h3>🌙 Tonight's Sky</h3>
        <div className="current-date">
          {currentDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>

        <div className="moon-phase-display">
          <span className="moon-emoji">{moonPhase.emoji}</span>
          <div>
            <h4>Moon Phase</h4>
            <p>{moonPhase.name}</p>
          </div>
        </div>

        <div className="visible-planets">
          <h4>Visible Planets Tonight</h4>
          <ul>
            {visiblePlanets.map((planet, idx) => (
              <motion.li
                key={planet.name}
                className={planet.visible ? 'visible' : 'not-visible'}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <span className="planet-emoji">{planet.emoji}</span>
                <div>
                  <strong>{planet.name}</strong>
                  <span className="best-time">{planet.bestTime}</span>
                </div>
                {planet.visible && <span className="visible-badge">✓</span>}
              </motion.li>
            ))}
          </ul>
        </div>
      </Card>

      <Card className="sky-widget upcoming-events">
        <h3>📅 Upcoming Celestial Events</h3>
        <ul className="events-list">
          {upcomingEvents.map((event, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <span className="event-icon">{event.icon}</span>
              <div className="event-details">
                <strong>{event.event}</strong>
                <span className="event-date">{event.date}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </Card>

      <Card className="sky-widget viewing-tips">
        <h3>💡 Viewing Tips</h3>
        <ul className="tips-list">
          <li>
            <strong>Best Time:</strong> Between 9 PM - 2 AM for most objects
          </li>
          <li>
            <strong>Location:</strong> Find a dark spot away from city lights
          </li>
          <li>
            <strong>Equipment:</strong> Binoculars or a small telescope work great!
          </li>
          <li>
            <strong>Tip:</strong> Let your eyes adjust to darkness for 20-30 minutes
          </li>
        </ul>
      </Card>
    </div>
  );
};

export default SkyWidget;
