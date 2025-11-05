import { OrbitControls, Grid } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'
import Brick from './Brick'

/**
 * Main 3D Scene Component
 *
 * Handles the 3D environment including:
 * - Lighting setup
 * - Camera controls (orbit)
 * - Grid/ground plane
 * - Brick rendering and interaction
 */
export default function Scene({
  bricks,
  selectedBrickType,
  onAddBrick,
  onUpdateBrick,
  onRemoveBrick
}) {
  const gridRef = useRef()
  const [hoverPosition, setHoverPosition] = useState(null)

  /**
   * Handle click on the grid to place a new brick
   * Calculates snapped position based on Lego grid system
   */
  const handleGridClick = (e) => {
    if (!selectedBrickType) return

    e.stopPropagation()

    // Get intersection point
    const point = e.point

    // Snap to Lego grid (0.4 units = 1 Lego stud spacing)
    const LEGO_UNIT = 0.4
    const snappedX = Math.round(point.x / LEGO_UNIT) * LEGO_UNIT
    const snappedZ = Math.round(point.z / LEGO_UNIT) * LEGO_UNIT

    // Place brick at grid level (y=0) plus half brick height
    const brickHeight = getBrickHeight(selectedBrickType.type)
    const snappedY = brickHeight / 2

    // Create new brick
    const newBrick = {
      id: `brick-${Date.now()}-${Math.random()}`,
      type: selectedBrickType.type,
      position: [snappedX, snappedY, snappedZ],
      rotation: [0, 0, 0],
      color: selectedBrickType.color || '#ff0000'
    }

    onAddBrick(newBrick)
  }

  /**
   * Handle mouse movement over grid for placement preview
   */
  const handleGridHover = (e) => {
    if (!selectedBrickType) {
      setHoverPosition(null)
      return
    }

    const point = e.point
    const LEGO_UNIT = 0.4
    const snappedX = Math.round(point.x / LEGO_UNIT) * LEGO_UNIT
    const snappedZ = Math.round(point.z / LEGO_UNIT) * LEGO_UNIT
    const brickHeight = getBrickHeight(selectedBrickType.type)
    const snappedY = brickHeight / 2

    setHoverPosition([snappedX, snappedY, snappedZ])
  }

  /**
   * Get brick height based on type
   * Standard Lego brick height is 0.384 units (3 plates = 1 brick)
   */
  const getBrickHeight = (type) => {
    if (type.includes('plate')) return 0.128 // Plate height
    if (type.includes('tile')) return 0.128 // Tile height (same as plate)
    return 0.384 // Standard brick height
  }

  return (
    <>
      {/* Lighting setup for realistic rendering */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[-10, -10, -5]} intensity={0.3} />

      {/* Camera controls - allows user to orbit, zoom, and pan */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={5}
        maxDistance={50}
        maxPolarAngle={Math.PI / 2.1} // Prevent camera from going below ground
      />

      {/* Ground grid for visual reference */}
      <Grid
        ref={gridRef}
        args={[40, 40]}
        cellSize={0.4}
        cellThickness={0.5}
        cellColor="#6f6f6f"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#9d4b4b"
        fadeDistance={50}
        fadeStrength={1}
        followCamera={false}
        infiniteGrid={false}
      />

      {/* Invisible ground plane for click detection */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        onClick={handleGridClick}
        onPointerMove={handleGridHover}
        onPointerOut={() => setHoverPosition(null)}
      >
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Render all placed bricks */}
      {bricks.map((brick) => (
        <Brick
          key={brick.id}
          brick={brick}
          onUpdate={(updates) => onUpdateBrick(brick.id, updates)}
          onRemove={() => onRemoveBrick(brick.id)}
        />
      ))}

      {/* Hover preview brick (ghost brick) */}
      {hoverPosition && selectedBrickType && (
        <Brick
          brick={{
            id: 'preview',
            type: selectedBrickType.type,
            position: hoverPosition,
            rotation: [0, 0, 0],
            color: selectedBrickType.color || '#ff0000'
          }}
          isPreview={true}
        />
      )}
    </>
  )
}
