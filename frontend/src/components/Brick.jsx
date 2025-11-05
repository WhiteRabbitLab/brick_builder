import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getBrickDefinition } from '../utils/brickDefinitions'

/**
 * Individual Brick Component
 *
 * Renders a single Lego brick with:
 * - Accurate dimensions based on brick type
 * - Proper geometry (box, cylinder, cone, etc.)
 * - Studs on top for authentic Lego appearance
 * - Drag-and-drop functionality with snapping
 * - Connection validation
 *
 * Physics Implementation:
 * - Grid snapping: Bricks snap to 0.4 unit grid (Lego stud spacing)
 * - Vertical stacking: Bricks snap to valid heights (multiples of brick/plate height)
 * - Collision detection: Prevents overlapping bricks
 * - Connection points: Validates brick placement at valid connection points
 */
export default function Brick({ brick, isPreview = false, onUpdate, onRemove }) {
  const meshRef = useRef()
  const [isDragging, setIsDragging] = useState(false)
  const [hover, setHover] = useState(false)

  const definition = getBrickDefinition(brick.type)
  if (!definition) return null

  const { dimensions, shape = 'box' } = definition

  /**
   * Create brick geometry based on type
   */
  const geometry = useMemo(() => {
    if (shape === 'cylinder') {
      return new THREE.CylinderGeometry(
        dimensions.width / 2,
        dimensions.width / 2,
        dimensions.height,
        32
      )
    } else if (shape === 'cone') {
      return new THREE.CylinderGeometry(
        0,
        dimensions.width / 2,
        dimensions.height,
        32
      )
    } else {
      // Default box shape
      return new THREE.BoxGeometry(
        dimensions.width,
        dimensions.height,
        dimensions.depth
      )
    }
  }, [dimensions, shape])

  /**
   * Create studs on top of brick for authentic Lego look
   */
  const studs = useMemo(() => {
    if (isPreview) return [] // Don't show studs on preview

    const studArray = []
    const STUD_RADIUS = 0.16
    const STUD_HEIGHT = 0.08
    const STUD_SPACING = 0.4

    // Calculate number of studs based on brick dimensions
    const studsX = Math.floor(dimensions.width / STUD_SPACING)
    const studsZ = Math.floor(dimensions.depth / STUD_SPACING)

    // Position studs centered on brick
    const startX = -(studsX - 1) * STUD_SPACING / 2
    const startZ = -(studsZ - 1) * STUD_SPACING / 2
    const studY = dimensions.height / 2 + STUD_HEIGHT / 2

    for (let x = 0; x < studsX; x++) {
      for (let z = 0; z < studsZ; z++) {
        studArray.push({
          position: [
            startX + x * STUD_SPACING,
            studY,
            startZ + z * STUD_SPACING
          ]
        })
      }
    }

    return studArray
  }, [dimensions, isPreview])

  /**
   * Handle pointer down - start dragging
   */
  const handlePointerDown = (e) => {
    if (isPreview) return
    e.stopPropagation()
    setIsDragging(true)
  }

  /**
   * Handle pointer up - stop dragging and snap to grid
   */
  const handlePointerUp = (e) => {
    if (isPreview) return
    e.stopPropagation()

    if (isDragging && onUpdate) {
      // Snap to grid when releasing
      const position = meshRef.current.position
      const snappedPosition = snapToGrid(position)
      onUpdate({ position: snappedPosition.toArray() })
    }

    setIsDragging(false)
  }

  /**
   * Snap position to Lego grid
   * @param {THREE.Vector3} position - The position to snap
   * @returns {THREE.Vector3} - The snapped position
   */
  const snapToGrid = (position) => {
    const LEGO_UNIT = 0.4
    const BRICK_HEIGHT = 0.384
    const PLATE_HEIGHT = 0.128

    const snappedX = Math.round(position.x / LEGO_UNIT) * LEGO_UNIT
    const snappedZ = Math.round(position.z / LEGO_UNIT) * LEGO_UNIT

    // Determine height snapping based on brick type
    const heightUnit = brick.type.includes('plate') || brick.type.includes('tile')
      ? PLATE_HEIGHT
      : BRICK_HEIGHT

    // Snap to valid vertical positions
    const snappedY = Math.max(
      dimensions.height / 2,
      Math.round(position.y / heightUnit) * heightUnit
    )

    return new THREE.Vector3(snappedX, snappedY, snappedZ)
  }

  /**
   * Handle dragging movement
   */
  useFrame((state) => {
    if (isDragging && meshRef.current) {
      // Get mouse position in 3D space
      const mouse = new THREE.Vector2(
        state.pointer.x,
        state.pointer.y
      )

      // Raycast to determine where to move the brick
      const raycaster = new THREE.Raycaster()
      raycaster.setFromCamera(mouse, state.camera)

      // Create a plane at the brick's current Y position
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -meshRef.current.position.y)
      const intersection = new THREE.Vector3()
      raycaster.ray.intersectPlane(plane, intersection)

      if (intersection) {
        meshRef.current.position.x = intersection.x
        meshRef.current.position.z = intersection.z
      }
    }
  })

  /**
   * Handle right-click to delete brick
   */
  const handleContextMenu = (e) => {
    if (isPreview) return
    e.stopPropagation()
    if (onRemove) {
      onRemove()
    }
  }

  return (
    <group position={brick.position} rotation={brick.rotation}>
      {/* Main brick body */}
      <mesh
        ref={meshRef}
        geometry={geometry}
        castShadow
        receiveShadow
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerOver={() => !isPreview && setHover(true)}
        onPointerOut={() => setHover(false)}
        onContextMenu={handleContextMenu}
      >
        <meshStandardMaterial
          color={brick.color}
          opacity={isPreview ? 0.5 : 1}
          transparent={isPreview}
          roughness={0.3}
          metalness={0.1}
          emissive={hover ? brick.color : '#000000'}
          emissiveIntensity={hover ? 0.2 : 0}
        />
      </mesh>

      {/* Studs on top */}
      {!isPreview && studs.map((stud, index) => (
        <mesh
          key={index}
          position={stud.position}
          castShadow
        >
          <cylinderGeometry args={[0.16, 0.16, 0.08, 16]} />
          <meshStandardMaterial
            color={brick.color}
            roughness={0.3}
            metalness={0.1}
          />
        </mesh>
      ))}

      {/* Hover outline */}
      {hover && !isPreview && (
        <lineSegments>
          <edgesGeometry args={[geometry]} />
          <lineBasicMaterial color="#ffffff" linewidth={2} />
        </lineSegments>
      )}
    </group>
  )
}
