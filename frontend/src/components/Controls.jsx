import React from 'react';
import './Controls.css';

const Controls = ({ currentStep, totalSteps, description, onNext, onPrev, onReset }) => {
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;
  const progress = totalSteps > 0 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  return (
    <div className="controls-container">
      <div className="step-info">
        <h2 className="step-title">
          Step {currentStep} of {totalSteps - 1}
        </h2>
        {description && (
          <p className="step-description">{description}</p>
        )}
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="controls-buttons">
        <button
          className="control-btn secondary"
          onClick={onReset}
          disabled={isFirstStep}
        >
          Reset
        </button>

        <button
          className="control-btn secondary"
          onClick={onPrev}
          disabled={isFirstStep}
        >
          ← Previous
        </button>

        <button
          className="control-btn primary"
          onClick={onNext}
          disabled={isLastStep}
        >
          {isLastStep ? 'Complete!' : 'Next →'}
        </button>
      </div>

      <div className="keyboard-hint">
        <kbd>SPACE</kbd> to advance • <kbd>←</kbd> previous • <kbd>→</kbd> next • <kbd>R</kbd> reset
      </div>

      {isLastStep && (
        <div className="completion-message">
          <div className="completion-icon">🎉</div>
          <h3>Puzzle Solved!</h3>
          <p>The peg solitaire has been solved in {totalSteps - 1} moves.</p>
        </div>
      )}
    </div>
  );
};

export default Controls;
