import React, { useState, useEffect, useCallback } from 'react';
import Board from './components/Board';
import Controls from './components/Controls';
import './App.css';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [solution, setSolution] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [displayStep, setDisplayStep] = useState(0); // The step actually shown on board
  const [nextMove, setNextMove] = useState(null); // The move to preview with arrow
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const fetchSolution = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${API_BASE_URL}/solution`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        setSolution(data.steps);
      } else {
        throw new Error(data.error || 'Failed to fetch solution');
      }
    } catch (err) {
      console.error('Error fetching solution:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = useCallback(() => {
    if (solution && currentStep < solution.length - 1 && !isAnimating) {
      const nextStepIndex = currentStep + 1;
      const nextStepData = solution[nextStepIndex];

      setIsAnimating(true);

      // Show arrow on current board with next move
      setNextMove(nextStepData.move);

      // After 0.4 seconds (arrow animation), update the board
      setTimeout(() => {
        setCurrentStep(nextStepIndex);
        setDisplayStep(nextStepIndex);
        setNextMove(null);

        // After 0.5 more seconds (highlights), allow next move
        setTimeout(() => {
          setIsAnimating(false);
        }, 500);
      }, 400);
    }
  }, [solution, currentStep, isAnimating]);

  const handlePrev = useCallback(() => {
    if (currentStep > 0 && !isAnimating) {
      setCurrentStep(currentStep - 1);
      setDisplayStep(currentStep - 1);
      setNextMove(null);
    }
  }, [currentStep, isAnimating]);

  const handleReset = useCallback(() => {
    if (!isAnimating) {
      setCurrentStep(0);
      setDisplayStep(0);
      setNextMove(null);
    }
  }, [isAnimating]);

  // Fetch the solution from the backend
  useEffect(() => {
    fetchSolution();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!solution) return;

      switch (e.key) {
        case ' ':
        case 'Spacebar':
          e.preventDefault();
          handleNext();
          break;
        case 'ArrowRight':
          handleNext();
          break;
        case 'ArrowLeft':
          handlePrev();
          break;
        case 'r':
        case 'R':
          handleReset();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [solution, handleNext, handlePrev, handleReset]);

  if (loading) {
    return (
      <div className="app">
        <div className="container">
          <header className="header">
            <h1 className="title">Peg Solitaire Solution Visualizer</h1>
            <p className="subtitle">Computing optimal solution...</p>
          </header>
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Loading</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="container">
          <header className="header">
            <h1 className="title">Peg Solitaire Solution Visualizer</h1>
          </header>
          <div className="error-container">
            <div className="error-icon">⚠️</div>
            <h2>Error Loading Solution</h2>
            <p className="error-message">{error}</p>
            <p className="error-hint">
              Make sure the backend server is running on port 5000.
            </p>
            <button className="retry-button" onClick={fetchSolution}>
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!solution || solution.length === 0) {
    return (
      <div className="app">
        <div className="container">
          <header className="header">
            <h1 className="title">Peg Solitaire Solution Visualizer</h1>
          </header>
          <div className="error-container">
            <p>No solution available</p>
          </div>
        </div>
      </div>
    );
  }

  const currentStepData = solution[displayStep];

  // Determine which move to show (either the preview arrow or the completed move)
  const moveToShow = nextMove || currentStepData.move;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Peg Solitaire Solution Visualizer</h1>
          <p className="subtitle">
            Watch the classic puzzle solve itself step by step
          </p>
        </header>

        <Board
          board={currentStepData.board}
          lastMove={moveToShow}
          showArrowOnly={nextMove !== null}
        />

        <Controls
          currentStep={currentStep}
          totalSteps={solution.length}
          description={currentStepData.description}
          onNext={handleNext}
          onPrev={handlePrev}
          onReset={handleReset}
        />

        <footer className="footer">
          <p>Press SPACE to advance through the solution</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
