# Quick Start Guide

Get up and running with Lego Builder in 5 minutes!

## Step 1: Start the Backend

Open a terminal and run:

```bash
cd /Users/lukeneal/Documents/lego-builder-app/backend

# Create virtual environment (first time only)
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # On Mac/Linux
# OR
venv\Scripts\activate  # On Windows

# Install dependencies (first time only)
pip install -r requirements_simple.txt

# Start the server
python main_simple.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

## Step 2: Start the Frontend

Open a **NEW** terminal (keep the backend running!) and run:

```bash
cd /Users/lukeneal/Documents/lego-builder-app/frontend

# Install dependencies (first time only)
npm install

# Start the dev server
npm run dev
```

You should see:
```
  VITE v... ready in ...ms

  ➜  Local:   http://localhost:5173/
```

## Step 3: Open the App

Open your browser and go to:
```
http://localhost:5173
```

## You're Ready to Build!

1. **Pick a color** from the color palette on the left
2. **Select a brick** from the brick categories
3. **Click on the grid** to place bricks
4. **Drag bricks** to move them around
5. **Right-click** to delete a brick
6. **Save your creation** using the toolbar on the right

## Troubleshooting

### Port already in use?

**Backend (port 8000):**
```bash
# Kill the process using port 8000
lsof -ti:8000 | xargs kill -9
```

**Frontend (port 5173):**
```bash
# Kill the process using port 5173
lsof -ti:5173 | xargs kill -9
```

### Can't see the 3D view?

- Make sure your browser supports WebGL
- Try a different browser (Chrome, Firefox, or Safari)
- Update your graphics drivers

### Save/Load not working?

- Make sure the backend is running on port 8000
- Check the browser console for errors (F12)
- Verify CORS is not blocking requests

## Next Steps

Check out the full [README.md](README.md) for:
- Detailed feature list
- Complete API documentation
- Brick categories and types
- Physics implementation details
- Development tips

**Happy Building!** 🎉
