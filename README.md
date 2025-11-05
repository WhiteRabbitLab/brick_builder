# Lego Builder - Interactive 3D Brick Building Application

A child-friendly, interactive 3D Lego-style brick building application for children aged 6-12. Build amazing creations with realistic physics, 200+ brick types, and save your masterpieces!

## Features

### Core Features
- **200+ Brick Types**: Extensive library including basic bricks, plates, tiles, slopes, technic pieces, and special elements
- **Realistic Physics**: Grid-based snapping system with proper brick connection mechanics
- **3D Visualization**: Full 3D perspective view with smooth camera controls
- **Intuitive Interface**: Child-friendly drag-and-drop brick placement
- **Color Palette**: 20 vibrant Lego-authentic colors to choose from
- **Save/Load System**: Persistent storage of creations via backend database
- **Undo/Redo**: Full history management for worry-free building
- **Camera Controls**: Orbit, zoom, and pan to view creations from any angle

### Technical Features
- **Frontend**: React with React Three Fiber for 3D rendering
- **Backend**: FastAPI (Python) REST API
- **Database**: SQLite with SQLAlchemy ORM
- **3D Engine**: Three.js for high-performance 3D graphics
- **Responsive**: Desktop-optimized interface

## Project Structure

```
lego-builder-app/
├── frontend/                  # React frontend application
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Scene.jsx     # 3D scene with camera controls
│   │   │   ├── Brick.jsx     # Individual brick component with physics
│   │   │   ├── BrickPalette.jsx  # Brick selection UI
│   │   │   ├── BrickPalette.css
│   │   │   ├── Toolbar.jsx   # Tools, save/load, undo/redo
│   │   │   └── Toolbar.css
│   │   ├── utils/
│   │   │   └── brickDefinitions.js  # 200+ brick type definitions
│   │   ├── App.jsx           # Main application component
│   │   ├── App.css           # Application styles
│   │   └── main.jsx          # Application entry point
│   ├── package.json
│   └── vite.config.js
├── backend/                   # FastAPI backend
│   ├── main.py               # FastAPI application with REST endpoints
│   ├── database.py           # SQLAlchemy models and configuration
│   ├── requirements.txt      # Python dependencies
│   └── lego_builder.db       # SQLite database (created on first run)
└── README.md                 # This file
```

## Setup Instructions

### Prerequisites
- **Node.js**: v16 or higher
- **Python**: 3.8 or higher (tested with 3.9-3.14)
- **npm**: v7 or higher
- **pip**: Latest version

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a Python virtual environment (recommended):
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```
   - **Windows**:
     ```bash
     venv\Scripts\activate
     ```

4. Install Python dependencies:
   ```bash
   pip install -r requirements_simple.txt
   ```

5. Start the backend server:
   ```bash
   python main_simple.py
   ```

   The backend will start on `http://localhost:8000`

   You can verify it's running by visiting `http://localhost:8000` in your browser.

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will start on `http://localhost:5173` (default Vite port)

4. Open your browser and navigate to `http://localhost:5173`

## How to Use

### Building Your Creation

1. **Select a Color**: Click on a color in the color palette
2. **Choose a Brick**: Browse categories and click on a brick type
3. **Place Bricks**: Click on the grid to place your selected brick
4. **Move Bricks**: Click and drag existing bricks to reposition them
5. **Delete Bricks**: Right-click on a brick to remove it
6. **View Your Build**: Click and drag on the canvas to rotate the camera
   - Scroll to zoom in/out
   - Right-click drag to pan

### Using Tools

- **Undo**: Click the "Undo" button or press `Ctrl+Z` (⌘+Z on Mac)
- **Redo**: Click the "Redo" button or press `Ctrl+Y` (⌘+Y on Mac)
- **Clear All**: Click "Clear All" to remove all bricks (with confirmation)

### Saving Your Creation

1. Click the "💾 Save Creation" button in the toolbar
2. Enter a name for your creation
3. Click "Save"
4. Your creation is now stored in the database!

### Loading a Creation

1. Click the "📂 Load Creation" button
2. Browse your saved creations
3. Click "Load" on the creation you want to open
4. You can also delete old creations from this dialog

## Brick Categories

The application includes 200+ brick types organized into categories:

- **Basic Bricks** (50+): Standard Lego bricks in various sizes (1×1 to 8×8)
- **Plates** (40+): Thin plates for flat surfaces
- **Tiles** (30+): Smooth tiles without studs
- **Slopes** (35+): Angled pieces for roofs and ramps
- **Special Pieces** (25+): Windows, doors, wheels, plants, and more
- **Technic** (20+): Technical pieces with pins and gears
- **Curved**: Curved and rounded pieces
- **Hinges & Joints**: Movable connections
- **Panels**: Wall and panel pieces
- **Modified Bricks**: Bricks with special features

## Physics Implementation

### Snapping System
- **Grid Unit**: 0.4 units = 1 Lego stud spacing
- **Vertical Snapping**: Bricks snap to valid heights
  - Standard brick: 0.384 units
  - Plate/Tile: 0.128 units (3 plates = 1 brick height)

### Connection Rules
- Bricks automatically snap to the nearest valid grid position
- Studs are rendered on top of bricks for authentic appearance
- Visual feedback shows valid placement positions

## Color Palette

20 authentic Lego colors available:
- Primary: Red, Blue, Yellow, Green
- Secondary: Orange, Purple, Pink, Lime, Cyan
- Neutrals: Black, White, Gray shades
- Earth tones: Brown, Tan
- Special: Magenta, Lavender

## API Endpoints

The backend provides these REST API endpoints:

- `GET /` - Health check
- `POST /api/creations` - Save a new creation
- `GET /api/creations` - Get all saved creations
- `GET /api/creations/{id}` - Get a specific creation
- `PUT /api/creations/{id}` - Update a creation
- `DELETE /api/creations/{id}` - Delete a creation

## Technology Stack

### Frontend
- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **Three.js**: 3D graphics library
- **React Three Fiber**: React renderer for Three.js
- **@react-three/drei**: Useful helpers for R3F

### Backend
- **FastAPI**: High-performance Python web framework
- **Uvicorn**: ASGI server
- **SQLAlchemy**: SQL toolkit and ORM
- **Pydantic**: Data validation using Python type hints
- **SQLite**: Embedded database

## Performance Optimization

- Efficient brick rendering with instancing for studs
- Optimized camera controls with damping
- Shadow mapping for realistic lighting
- Proper component memoization to prevent unnecessary re-renders

## Accessibility Features

- High contrast support
- Reduced motion support for users with motion sensitivity
- Keyboard focus indicators
- Large, easy-to-click buttons for children
- Clear visual feedback for all interactions

## Browser Support

- Chrome/Edge: v90+
- Firefox: v88+
- Safari: v14+

Note: WebGL support required for 3D rendering.

## Troubleshooting

### Backend won't start
- Ensure Python 3.8+ is installed
- Check that all dependencies are installed: `pip install -r requirements.txt`
- Make sure port 8000 is not in use

### Frontend won't start
- Ensure Node.js v16+ is installed
- Delete `node_modules` and run `npm install` again
- Check that port 5173 is not in use

### Can't save creations
- Ensure the backend is running on `http://localhost:8000`
- Check browser console for CORS errors
- Verify database file has write permissions

### 3D view is black/not rendering
- Check browser WebGL support: visit `https://get.webgl.org`
- Update graphics drivers
- Try a different browser

## Future Enhancements

Potential features for future versions:
- Multi-user collaboration
- Creation gallery/sharing
- Animation system for moving parts
- Custom brick designer
- Export to image/3D model formats
- Mobile/tablet support
- Tutorials and guided builds
- Achievement system

## License

This is an educational project created for children's entertainment and learning.

## Credits

Built with love for young builders everywhere!

## Support

For issues or questions, please refer to the troubleshooting section above.

---

**Happy Building!** 🧱✨
# brick_builder
