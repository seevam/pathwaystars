import React, { useState } from 'react';
import { motion } from 'framer-motion';
import StepGuide from '../components/build/StepGuide';
import Checklist from '../components/build/Checklist';
import Button from '../components/common/Button';
import { telescopeBuildSteps } from '../data/achievements';
import './Page.css';
import './Build.css';

const Build = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [checkedItems, setCheckedItems] = useState([]);

  const allMaterials = [
    'Two magnifying lenses (convex lenses)',
    'Cardboard tube or PVC pipe (about 12-18 inches)',
    'Smaller tube that fits inside the larger one',
    'Tape or glue',
    'Scissors or craft knife',
    'Ruler',
    'Paint for decoration (optional)'
  ];

  const handleStepClick = (stepId) => {
    setActiveStep(stepId);
  };

  const handleCompleteStep = (stepId) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps([...completedSteps, stepId]);
    }
    // Move to next step
    if (stepId < telescopeBuildSteps.length) {
      setActiveStep(stepId + 1);
    }
  };

  const handleToggleItem = (index) => {
    if (checkedItems.includes(index)) {
      setCheckedItems(checkedItems.filter(i => i !== index));
    } else {
      setCheckedItems([...checkedItems, index]);
    }
  };

  const progressPercentage = Math.round((completedSteps.length / telescopeBuildSteps.length) * 100);

  return (
    <main className="page build-page">
      <div className="container">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>🔭 Build Your Telescope</h1>
          <p className="page-subtitle">
            Step-by-step guide to building your own telescope
          </p>
        </motion.div>

        <div className="build-progress">
          <h3>🎯 Your Progress</h3>
          <div className="progress-stats">
            <span>Steps Completed: {completedSteps.length} / {telescopeBuildSteps.length}</span>
            <span className="progress-percent">{progressPercentage}%</span>
          </div>
          <div className="build-progress-bar">
            <motion.div
              className="build-progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <Checklist
          items={allMaterials}
          checkedItems={checkedItems}
          onToggle={handleToggleItem}
        />

        <div className="steps-container">
          <h2>📖 Building Instructions</h2>
          {telescopeBuildSteps.map((step) => (
            <div key={step.id}>
              <StepGuide
                step={step}
                isActive={activeStep === step.id}
                isCompleted={completedSteps.includes(step.id)}
                onClick={() => handleStepClick(step.id)}
              />
              {activeStep === step.id && (
                <div className="step-actions">
                  <Button
                    variant="primary"
                    onClick={() => handleCompleteStep(step.id)}
                    disabled={completedSteps.includes(step.id)}
                  >
                    {completedSteps.includes(step.id) ? '✓ Completed' : 'Mark as Complete'}
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>

        {progressPercentage === 100 && (
          <motion.div
            className="completion-celebration"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <h2>🎉 Congratulations!</h2>
            <p>
              You've completed your telescope! Now it's time to explore the night sky
              and discover the wonders of the universe.
            </p>
            <Button variant="primary">Share Your Telescope</Button>
          </motion.div>
        )}
      </div>
    </main>
  );
};

export default Build;
