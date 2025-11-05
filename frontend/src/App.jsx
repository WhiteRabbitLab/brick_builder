import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './components/Scene'
import BrickPalette from './components/BrickPalette'
import Toolbar from './components/Toolbar'
import './App.css'

/**
 * Main Lego Builder Application Component
 *
 * This component orchestrates the entire Lego builder experience:
 * - 3D canvas for building
 * - Brick palette for selection
 * - Toolbar for save/load/undo/redo operations
 */
function App() {
  const [bricks, setBricks] = useState([])
  const [selectedBrickType, setSelectedBrickType] = useState(null)
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  /**
   * Add a new brick to the scene
   * @param {Object} brick - The brick data including type, position, rotation, color
   */
  const addBrick = (brick) => {
    const newBricks = [...bricks, brick]
    setBricks(newBricks)
    addToHistory(newBricks)
  }

  /**
   * Update an existing brick
   * @param {string} id - The brick ID to update
   * @param {Object} updates - The properties to update
   */
  const updateBrick = (id, updates) => {
    const newBricks = bricks.map(brick =>
      brick.id === id ? { ...brick, ...updates } : brick
    )
    setBricks(newBricks)
    addToHistory(newBricks)
  }

  /**
   * Remove a brick from the scene
   * @param {string} id - The brick ID to remove
   */
  const removeBrick = (id) => {
    const newBricks = bricks.filter(brick => brick.id !== id)
    setBricks(newBricks)
    addToHistory(newBricks)
  }

  /**
   * Add current state to history for undo/redo functionality
   * @param {Array} newBricks - The new brick state
   */
  const addToHistory = (newBricks) => {
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(newBricks)
    setHistory(newHistory)
    setHistoryIndex(newHistory.length - 1)
  }

  /**
   * Undo the last action
   */
  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1)
      setBricks(history[historyIndex - 1])
    }
  }

  /**
   * Redo the last undone action
   */
  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1)
      setBricks(history[historyIndex + 1])
    }
  }

  /**
   * Clear all bricks from the scene
   */
  const clearAll = () => {
    const newBricks = []
    setBricks(newBricks)
    addToHistory(newBricks)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Lego Builder</h1>
        <p>Build amazing creations!</p>
      </header>

      <div className="app-container">
        <aside className="sidebar">
          <BrickPalette
            selectedBrickType={selectedBrickType}
            onSelectBrick={setSelectedBrickType}
          />
        </aside>

        <main className="canvas-container">
          <Canvas
            camera={{ position: [10, 10, 10], fov: 50 }}
            shadows
          >
            <Scene
              bricks={bricks}
              selectedBrickType={selectedBrickType}
              onAddBrick={addBrick}
              onUpdateBrick={updateBrick}
              onRemoveBrick={removeBrick}
            />
          </Canvas>
        </main>

        <aside className="toolbar-container">
          <Toolbar
            bricks={bricks}
            onUndo={undo}
            onRedo={redo}
            onClear={clearAll}
            canUndo={historyIndex > 0}
            canRedo={historyIndex < history.length - 1}
            setBricks={setBricks}
            addToHistory={addToHistory}
          />
        </aside>
      </div>
    </div>
  )
}

export default App
