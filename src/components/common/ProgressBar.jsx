import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ progress, height = '8px', showLabel = false }) => {
  return (
    <div className="progress-bar-container">
      {showLabel && <span className="progress-label">{progress}%</span>}
      <div className="progress-bar" style={{ height }}>
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        >
          {progress > 15 && <span className="progress-text">{progress}%</span>}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
