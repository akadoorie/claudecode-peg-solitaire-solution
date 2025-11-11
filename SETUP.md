# Setup and Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Python 3.8+** - [Download Python](https://www.python.org/downloads/)
- **Node.js 16+** - [Download Node.js](https://nodejs.org/)
- **npm** (comes with Node.js)

## Quick Start

Follow these steps to get the application running on your local machine.

### 1. Backend Setup (Python/Flask)

#### Step 1.1: Navigate to backend directory
```bash
cd backend
```

#### Step 1.2: Create a virtual environment (recommended)
```bash
# On Windows
python -m venv venv
venv\Scripts\activate

# On macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

You should see `(venv)` in your terminal prompt, indicating the virtual environment is active.

#### Step 1.3: Install Python dependencies
```bash
pip install -r requirements.txt
```

#### Step 1.4: Start the Flask server
```bash
python app.py
```

You should see output like:
```
Computing initial solution...
Solution found with X moves!
Server ready!
 * Running on http://127.0.0.1:5000
```

**Keep this terminal window open.** The backend server needs to keep running.

### 2. Frontend Setup (React/Vite)

#### Step 2.1: Open a NEW terminal window

Keep the backend running and open a new terminal window.

#### Step 2.2: Navigate to frontend directory
```bash
cd frontend
```

#### Step 2.3: Install Node.js dependencies
```bash
npm install
```

This will take a minute or two to download all dependencies.

#### Step 2.4: Start the development server
```bash
npm run dev
```

You should see output like:
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  press h + enter to show help
```

### 3. Access the Application

Open your web browser and navigate to:
```
http://localhost:5173
```

You should see the Peg Solitaire Solution Visualizer!

## Using the Application

### Controls

- **SPACE key** - Advance to the next step
- **← (Left Arrow)** - Go to previous step
- **→ (Right Arrow)** - Go to next step
- **R key** - Reset to the beginning
- **Mouse clicks** - Use the on-screen buttons

### What to Expect

1. **Initial Screen**: You'll see the starting board configuration with 32 pegs
2. **Step Through**: Press SPACE to watch each move
3. **Visual Feedback**: Cells will highlight to show:
   - Red: Where the peg jumped from
   - Orange: The peg that was jumped over (removed)
   - Green: Where the peg landed
4. **Final State**: After all moves, only one peg remains in the center

## Troubleshooting

### Backend Issues

**Problem**: `ModuleNotFoundError: No module named 'flask'`
- **Solution**: Make sure you activated the virtual environment and ran `pip install -r requirements.txt`

**Problem**: `Address already in use` or port 5000 error
- **Solution**: Another application is using port 5000. Either:
  - Close the other application
  - Change the port in `backend/app.py` (line with `app.run()`)

**Problem**: Backend takes a long time to start
- **Solution**: This is normal! The solver is computing the solution on startup. It may take 10-30 seconds depending on your computer.

### Frontend Issues

**Problem**: `Cannot connect to backend` or API errors
- **Solution**: Make sure the backend server is running on port 5000

**Problem**: `npm install` fails
- **Solution**:
  - Make sure you have Node.js 16+ installed: `node --version`
  - Try deleting `node_modules` and `package-lock.json`, then run `npm install` again

**Problem**: Port 5173 is already in use
- **Solution**: Stop other Vite dev servers, or Vite will automatically try the next available port

### Browser Issues

**Problem**: Blank white screen
- **Solution**:
  - Check browser console for errors (F12)
  - Ensure backend is running and accessible at http://localhost:5000
  - Try hard refresh (Ctrl+F5 or Cmd+Shift+R)

## Architecture Overview

```
┌─────────────────┐         HTTP          ┌─────────────────┐
│                 │  ────────────────────► │                 │
│  React Frontend │      GET /api/...      │  Flask Backend  │
│  (Port 5173)    │  ◄────────────────────  │  (Port 5000)    │
│                 │       JSON Response     │                 │
└─────────────────┘                         └─────────────────┘
                                                     │
                                                     ▼
                                            ┌─────────────────┐
                                            │  Solver Engine  │
                                            │  (Backtracking) │
                                            └─────────────────┘
```

## Development Tips

### Running Backend Tests
```bash
cd backend
python solver.py
```

This will run the solver and print the solution to the console.

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
```

This creates a `dist/` folder with production-optimized files.

### Stopping the Servers

- **Backend**: Press `Ctrl+C` in the terminal running Flask
- **Frontend**: Press `Ctrl+C` in the terminal running Vite
- **Deactivate venv**: Type `deactivate` in the terminal

## Next Steps

- Customize the color scheme in `frontend/src/components/Board.css`
- Modify the board configuration in `backend/solver.py`
- Add sound effects or additional animations
- Deploy to a cloud platform

## Support

If you encounter any issues:
1. Check that both servers are running
2. Review the troubleshooting section above
3. Check browser console for error messages
4. Ensure all dependencies are installed correctly
