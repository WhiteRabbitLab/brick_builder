import { useState, useMemo } from 'react'
import {
  BRICK_DEFINITIONS,
  BRICK_CATEGORIES,
  BRICK_COLORS,
  getBricksByCategory,
  getAllCategories
} from '../utils/brickDefinitions'
import './BrickPalette.css'

/**
 * Brick Selection Palette Component
 *
 * Displays all available brick types organized by category.
 * Allows users to select brick type and color for placement.
 *
 * Features:
 * - Category filtering
 * - Color selection
 * - Search/filter functionality
 * - Visual brick preview
 * - Child-friendly interface
 */
export default function BrickPalette({ selectedBrickType, onSelectBrick }) {
  const [selectedCategory, setSelectedCategory] = useState(BRICK_CATEGORIES.BASIC)
  const [selectedColor, setSelectedColor] = useState(BRICK_COLORS.RED.hex)
  const [searchTerm, setSearchTerm] = useState('')

  const categories = getAllCategories()

  /**
   * Get filtered bricks based on category and search
   */
  const filteredBricks = useMemo(() => {
    let bricks = getBricksByCategory(selectedCategory)

    if (searchTerm) {
      bricks = bricks.filter(brick =>
        brick.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    return bricks
  }, [selectedCategory, searchTerm])

  /**
   * Handle brick selection
   */
  const handleBrickSelect = (brick) => {
    onSelectBrick({
      type: brick.id,
      color: selectedColor,
      name: brick.name
    })
  }

  /**
   * Check if brick is currently selected
   */
  const isBrickSelected = (brick) => {
    return selectedBrickType?.type === brick.id
  }

  return (
    <div className="brick-palette">
      <div className="palette-header">
        <h2>Brick Palette</h2>
        <p>Choose a brick to place</p>
      </div>

      {/* Search */}
      <div className="palette-search">
        <input
          type="text"
          placeholder="Search bricks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Color Selection */}
      <div className="color-selection">
        <h3>Color</h3>
        <div className="color-grid">
          {Object.values(BRICK_COLORS).map((color) => (
            <button
              key={color.hex}
              className={`color-button ${selectedColor === color.hex ? 'selected' : ''}`}
              style={{ backgroundColor: color.hex }}
              onClick={() => setSelectedColor(color.hex)}
              title={color.name}
              aria-label={color.name}
            >
              {selectedColor === color.hex && <span className="checkmark">✓</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="category-tabs">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Brick Grid */}
      <div className="brick-grid">
        {filteredBricks.length === 0 ? (
          <div className="no-results">
            <p>No bricks found</p>
          </div>
        ) : (
          filteredBricks.map((brick) => (
            <button
              key={brick.id}
              className={`brick-item ${isBrickSelected(brick) ? 'selected' : ''}`}
              onClick={() => handleBrickSelect(brick)}
              title={brick.name}
            >
              <div
                className="brick-preview"
                style={{
                  backgroundColor: selectedColor,
                  width: `${Math.min(brick.dimensions.width * 20, 60)}px`,
                  height: `${Math.min(brick.dimensions.height * 30, 60)}px`,
                }}
              />
              <span className="brick-name">{brick.name}</span>
            </button>
          ))
        )}
      </div>

      {/* Selected Brick Info */}
      {selectedBrickType && (
        <div className="selected-brick-info">
          <h3>Selected</h3>
          <div className="selected-brick-display">
            <div
              className="selected-brick-preview"
              style={{ backgroundColor: selectedColor }}
            />
            <div className="selected-brick-details">
              <p className="brick-name-large">{selectedBrickType.name}</p>
              <p className="brick-color">
                Color: {Object.values(BRICK_COLORS).find(c => c.hex === selectedColor)?.name}
              </p>
            </div>
          </div>
          <p className="instruction">Click on the grid to place</p>
        </div>
      )}
    </div>
  )
}
