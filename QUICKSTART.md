# Quick Start Guide

Get the Peg Solitaire Solution Visualizer running in 3 minutes!

## Prerequisites
- Python 3.8+
- Node.js 16+

## Step 1: Start the Backend (Terminal 1)

```bash
# Navigate to backend folder
cd backend

# Create virtual environment
python -m venv venv

# Activate it (Windows)
venv\Scripts\activate
# OR on Mac/Linux: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start server
python app.py
```

**Leave this terminal running!**

## Step 2: Start the Frontend (Terminal 2)

Open a NEW terminal:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

## Step 3: Open Browser

Navigate to: **http://localhost:5173**

## Usage

- Press **SPACE** to advance through the solution
  - Purple arrow shows the move (0.4s)
  - Board updates with colored highlights (0.5s)
- Use **← →** arrow keys to navigate back and forth
- Press **R** to reset to the beginning
- Watch the complete solution in ~28 seconds!

That's it! Enjoy watching the puzzle solve itself with smooth animations! 🎉

## Animation Flow

Each step takes ~0.9 seconds:
1. **Arrow Preview** (0.4s) - Shows where peg will move
2. **Board Update** - Peg moves instantly
3. **Highlights** (0.5s) - Red/Orange/Green flash showing the move
4. **Ready** - Next move can begin

---

For detailed troubleshooting, see [SETUP.md](./SETUP.md)
