# Peg Solitaire Solution Visualizer

A modern, professional web application that visualizes the solution to the classic Peg Solitaire puzzle game with fast, beautiful animations.

## Features

- **Animated Arrow Preview**: Purple arrow shows the move before it happens (0.4s)
- **Interactive Visualization**: Step through the complete solution one move at a time
- **Fast Animations**: Quick highlight system (0.5s) for smooth playback
- **Modern UI**: Clean, professional interface with glowing effects and smooth transitions
- **Smart Solver**: Python backend calculates the optimal solution using optimized backtracking algorithm
- **Real-time Updates**: React frontend communicates with Flask API for solution steps
- **Keyboard Controls**: SPACE, arrow keys, and R for navigation

## Tech Stack

- **Frontend**: React with Vite, modern CSS
- **Backend**: Python with Flask
- **Algorithm**: Backtracking solver for peg solitaire

## Project Structure

```
.
├── backend/
│   ├── solver.py          # Peg solitaire solving algorithm
│   ├── app.py             # Flask API server
│   └── requirements.txt   # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.jsx        # Main application
│   │   └── main.jsx       # Entry point
│   ├── package.json       # Node dependencies
│   └── vite.config.js     # Vite configuration
└── README.md

```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   venv\Scripts\activate  # On Windows
   # source venv/bin/activate  # On Mac/Linux
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the Flask server:
   ```bash
   python app.py
   ```

   The backend will start on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

   The frontend will start on `http://localhost:5173`

## How to Use

1. Start both the backend and frontend servers (follow setup instructions above)
2. Open your browser to `http://localhost:5173`
3. You'll see the initial peg solitaire board with 32 pegs
4. Press the **SPACE** key to advance through each step:
   - **Purple arrow** appears showing the move (0.4 seconds)
   - **Board updates** with the move executed
   - **Colored highlights** flash briefly (0.5 seconds):
     - Red: Where the peg jumped from
     - Orange: The peg that was removed
     - Green: Where the peg landed
5. Continue pressing SPACE to watch the complete solution
6. Use **← →** arrow keys to navigate, **R** to reset
7. Solution completes with one peg in the center (31 moves total)

## Game Rules

- **Objective**: End with a single peg in the center of the board
- **Movement**: A peg can jump over an adjacent peg into an empty space
- **Capture**: The jumped-over peg is removed from the board
- **Directions**: Pegs can jump horizontally or vertically (not diagonally)

## Board Representation

- `1` = Peg
- `0` = Empty space
- `2` = Out of bounds

## License

MIT
