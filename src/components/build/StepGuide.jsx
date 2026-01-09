import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import './StepGuide.css';

const StepGuide = ({ step, isActive, isCompleted, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        className={`step-guide ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
        onClick={onClick}
        hover={!isActive}
      >
        <div className="step-header">
          <span className="step-number">
            {isCompleted ? '✓' : step.id}
          </span>
          <div className="step-title-section">
            <h3>{step.icon} {step.title}</h3>
            <span className="step-time">{step.estimatedTime}</span>
          </div>
        </div>

        {isActive && (
          <motion.div
            className="step-content"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.4 }}
          >
            <p className="step-description">{step.description}</p>

            {step.materials && (
              <div className="step-section">
                <h4>📋 Materials Needed:</h4>
                <ul>
                  {step.materials.map((material, idx) => (
                    <li key={idx}>{material}</li>
                  ))}
                </ul>
              </div>
            )}

            {step.instructions && (
              <div className="step-section">
                <h4>🔧 Instructions:</h4>
                <ol className="instructions-list">
                  {step.instructions.map((instruction, idx) => (
                    <li key={idx}>{instruction}</li>
                  ))}
                </ol>
              </div>
            )}

            {step.safetyTip && (
              <div className="safety-tip">
                <strong>⚠️ Safety Tip:</strong> {step.safetyTip}
              </div>
            )}

            {step.safetyWarning && (
              <div className="safety-warning">
                <strong>🚨 Warning:</strong> {step.safetyWarning}
              </div>
            )}

            {step.tip && (
              <div className="helpful-tip">
                <strong>💡 Tip:</strong> {step.tip}
              </div>
            )}
          </motion.div>
        )}
      </Card>
    </motion.div>
  );
};

export default StepGuide;
