import { useState } from 'react'
import './Toolbar.css'

/**
 * Toolbar Component
 *
 * Provides controls for:
 * - Undo/Redo actions
 * - Save/Load creations
 * - Clear all bricks
 * - Display build statistics
 */
export default function Toolbar({
  bricks,
  onUndo,
  onRedo,
  onClear,
  canUndo,
  canRedo,
  setBricks,
  addToHistory
}) {
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [showLoadDialog, setShowLoadDialog] = useState(false)
  const [saveName, setSaveName] = useState('')
  const [savedCreations, setSavedCreations] = useState([])
  const [saveStatus, setSaveStatus] = useState('')
  const [loadStatus, setLoadStatus] = useState('')

  const API_URL = 'http://localhost:8000'

  /**
   * Save current creation to backend
   */
  const handleSave = async () => {
    if (!saveName.trim()) {
      setSaveStatus('Please enter a name')
      return
    }

    try {
      const response = await fetch(`${API_URL}/api/creations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: saveName,
          bricks: bricks
        })
      })

      if (response.ok) {
        setSaveStatus('Saved successfully!')
        setSaveName('')
        setTimeout(() => {
          setShowSaveDialog(false)
          setSaveStatus('')
        }, 1500)
      } else {
        setSaveStatus('Save failed. Please try again.')
      }
    } catch (error) {
      console.error('Save error:', error)
      setSaveStatus('Could not connect to server')
    }
  }

  /**
   * Load saved creations from backend
   */
  const handleLoadList = async () => {
    setShowLoadDialog(true)
    setLoadStatus('Loading...')

    try {
      const response = await fetch(`${API_URL}/api/creations`)

      if (response.ok) {
        const data = await response.json()
        setSavedCreations(data)
        setLoadStatus('')
      } else {
        setLoadStatus('Failed to load creations')
      }
    } catch (error) {
      console.error('Load error:', error)
      setLoadStatus('Could not connect to server')
    }
  }

  /**
   * Load a specific creation
   */
  const handleLoad = async (creationId) => {
    try {
      const response = await fetch(`${API_URL}/api/creations/${creationId}`)

      if (response.ok) {
        const data = await response.json()
        setBricks(data.bricks)
        addToHistory(data.bricks)
        setShowLoadDialog(false)
        setLoadStatus('')
      } else {
        setLoadStatus('Failed to load creation')
      }
    } catch (error) {
      console.error('Load error:', error)
      setLoadStatus('Could not connect to server')
    }
  }

  /**
   * Delete a saved creation
   */
  const handleDelete = async (creationId) => {
    if (!confirm('Are you sure you want to delete this creation?')) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/api/creations/${creationId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        // Refresh the list
        handleLoadList()
      } else {
        setLoadStatus('Failed to delete creation')
      }
    } catch (error) {
      console.error('Delete error:', error)
      setLoadStatus('Could not connect to server')
    }
  }

  /**
   * Handle clear all with confirmation
   */
  const handleClearWithConfirm = () => {
    if (bricks.length === 0) return

    if (confirm('Are you sure you want to clear all bricks?')) {
      onClear()
    }
  }

  return (
    <div className="toolbar">
      <div className="toolbar-header">
        <h2>Tools</h2>
      </div>

      {/* Statistics */}
      <div className="stats-section">
        <h3>Build Stats</h3>
        <div className="stat-item">
          <span className="stat-label">Bricks:</span>
          <span className="stat-value">{bricks.length}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-section">
        <h3>Actions</h3>

        <button
          className="toolbar-button undo-button"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
        >
          ↶ Undo
        </button>

        <button
          className="toolbar-button redo-button"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
        >
          ↷ Redo
        </button>

        <button
          className="toolbar-button clear-button"
          onClick={handleClearWithConfirm}
          disabled={bricks.length === 0}
          title="Clear all bricks"
        >
          🗑️ Clear All
        </button>
      </div>

      {/* Save/Load Section */}
      <div className="save-load-section">
        <h3>Save & Load</h3>

        <button
          className="toolbar-button save-button"
          onClick={() => setShowSaveDialog(true)}
          disabled={bricks.length === 0}
        >
          💾 Save Creation
        </button>

        <button
          className="toolbar-button load-button"
          onClick={handleLoadList}
        >
          📂 Load Creation
        </button>
      </div>

      {/* Save Dialog */}
      {showSaveDialog && (
        <div className="dialog-overlay" onClick={() => setShowSaveDialog(false)}>
          <div className="dialog" onClick={(e) => e.stopPropagation()}>
            <h3>Save Creation</h3>
            <input
              type="text"
              placeholder="Enter a name for your creation"
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              className="dialog-input"
              autoFocus
            />
            {saveStatus && <p className="status-message">{saveStatus}</p>}
            <div className="dialog-buttons">
              <button onClick={handleSave} className="dialog-button primary">
                Save
              </button>
              <button
                onClick={() => {
                  setShowSaveDialog(false)
                  setSaveStatus('')
                }}
                className="dialog-button"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Load Dialog */}
      {showLoadDialog && (
        <div className="dialog-overlay" onClick={() => setShowLoadDialog(false)}>
          <div className="dialog large" onClick={(e) => e.stopPropagation()}>
            <h3>Load Creation</h3>
            {loadStatus && <p className="status-message">{loadStatus}</p>}
            <div className="creation-list">
              {savedCreations.length === 0 ? (
                <p className="no-creations">No saved creations found</p>
              ) : (
                savedCreations.map((creation) => (
                  <div key={creation.id} className="creation-item">
                    <div className="creation-info">
                      <h4>{creation.name}</h4>
                      <p>{creation.bricks.length} bricks</p>
                      <p className="creation-date">
                        {new Date(creation.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="creation-actions">
                      <button
                        onClick={() => handleLoad(creation.id)}
                        className="dialog-button primary small"
                      >
                        Load
                      </button>
                      <button
                        onClick={() => handleDelete(creation.id)}
                        className="dialog-button danger small"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="dialog-buttons">
              <button
                onClick={() => {
                  setShowLoadDialog(false)
                  setLoadStatus('')
                }}
                className="dialog-button"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="instructions-section">
        <h3>How to Build</h3>
        <ul className="instruction-list">
          <li>🎨 Pick a color and brick</li>
          <li>🖱️ Click on grid to place</li>
          <li>✋ Drag bricks to move</li>
          <li>🗑️ Right-click to delete</li>
          <li>🔄 Use undo/redo buttons</li>
        </ul>
      </div>
    </div>
  )
}
