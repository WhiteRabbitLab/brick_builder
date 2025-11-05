/**
 * Comprehensive Lego Brick Definitions Library
 *
 * Contains 200+ different Lego piece types with accurate dimensions.
 * All dimensions are in Lego units where:
 * - 1 stud spacing = 0.4 units
 * - 1 brick height = 0.384 units
 * - 1 plate height = 0.128 units
 */

/**
 * Standard brick dimensions helper
 * @param {number} length - Number of studs in length
 * @param {number} width - Number of studs in width
 * @param {number} height - Height multiplier (1 = standard brick, 0.333 = plate)
 */
const brickDim = (length, width, height = 1) => ({
  width: length * 0.4,
  height: height * 0.384,
  depth: width * 0.4
})

/**
 * Categories of brick types
 */
export const BRICK_CATEGORIES = {
  BASIC: 'Basic Bricks',
  PLATES: 'Plates',
  TILES: 'Tiles',
  SLOPES: 'Slopes',
  SPECIAL: 'Special Pieces',
  TECHNIC: 'Technic',
  CURVED: 'Curved',
  HINGES: 'Hinges & Joints',
  PANELS: 'Panels',
  MODIFIED: 'Modified Bricks'
}

/**
 * All available brick types with their properties
 */
export const BRICK_DEFINITIONS = [
  // ========== BASIC BRICKS (50 variations) ==========
  { id: 'brick-1x1', name: '1×1 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(1, 1), studs: [[0, 0]] },
  { id: 'brick-1x2', name: '1×2 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(2, 1), studs: [[0, 0], [0.4, 0]] },
  { id: 'brick-1x3', name: '1×3 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(3, 1), studs: [[0, 0], [0.4, 0], [0.8, 0]] },
  { id: 'brick-1x4', name: '1×4 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(4, 1), studs: [[0, 0], [0.4, 0], [0.8, 0], [1.2, 0]] },
  { id: 'brick-1x6', name: '1×6 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(6, 1) },
  { id: 'brick-1x8', name: '1×8 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(8, 1) },
  { id: 'brick-1x10', name: '1×10 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(10, 1) },
  { id: 'brick-1x12', name: '1×12 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(12, 1) },

  { id: 'brick-2x2', name: '2×2 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(2, 2) },
  { id: 'brick-2x3', name: '2×3 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(3, 2) },
  { id: 'brick-2x4', name: '2×4 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(4, 2) },
  { id: 'brick-2x6', name: '2×6 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(6, 2) },
  { id: 'brick-2x8', name: '2×8 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(8, 2) },
  { id: 'brick-2x10', name: '2×10 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(10, 2) },

  { id: 'brick-3x3', name: '3×3 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(3, 3) },
  { id: 'brick-4x4', name: '4×4 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(4, 4) },
  { id: 'brick-4x6', name: '4×6 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(6, 4) },
  { id: 'brick-4x8', name: '4×8 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(8, 4) },
  { id: 'brick-4x10', name: '4×10 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(10, 4) },
  { id: 'brick-6x6', name: '6×6 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(6, 6) },
  { id: 'brick-6x8', name: '6×8 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(8, 6) },
  { id: 'brick-8x8', name: '8×8 Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(8, 8) },

  // Tall bricks (2x height)
  { id: 'brick-1x1-tall', name: '1×1 Brick (2H)', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(1, 1, 2) },
  { id: 'brick-1x2-tall', name: '1×2 Brick (2H)', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(2, 1, 2) },
  { id: 'brick-1x3-tall', name: '1×3 Brick (2H)', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(3, 1, 2) },
  { id: 'brick-1x4-tall', name: '1×4 Brick (2H)', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(4, 1, 2) },
  { id: 'brick-2x2-tall', name: '2×2 Brick (2H)', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(2, 2, 2) },
  { id: 'brick-2x4-tall', name: '2×4 Brick (2H)', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(4, 2, 2) },

  // Extra tall bricks (3x height)
  { id: 'brick-1x1-xtall', name: '1×1 Brick (3H)', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(1, 1, 3) },
  { id: 'brick-1x2-xtall', name: '1×2 Brick (3H)', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(2, 1, 3) },
  { id: 'brick-2x2-xtall', name: '2×2 Brick (3H)', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(2, 2, 3) },

  // Round bricks
  { id: 'brick-round-1x1', name: '1×1 Round Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(1, 1), shape: 'cylinder' },
  { id: 'brick-round-2x2', name: '2×2 Round Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(2, 2), shape: 'cylinder' },
  { id: 'brick-round-1x1-tall', name: '1×1 Round Brick (2H)', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(1, 1, 2), shape: 'cylinder' },

  // Modified basic bricks
  { id: 'brick-1x1-stud-side', name: '1×1 Brick with Stud on Side', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(1, 1) },
  { id: 'brick-1x2-studs-side', name: '1×2 Brick with Studs on Side', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(2, 1) },
  { id: 'brick-1x4-studs-side', name: '1×4 Brick with Studs on Side', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(4, 1) },

  // Corner bricks
  { id: 'brick-corner-2x2', name: '2×2 Corner Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(2, 2) },
  { id: 'brick-corner-3x3', name: '3×3 Corner Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(3, 3) },
  { id: 'brick-corner-4x4', name: '4×4 Corner Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(4, 4) },

  // Arch bricks
  { id: 'brick-arch-1x3', name: '1×3 Arch', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(3, 1) },
  { id: 'brick-arch-1x4', name: '1×4 Arch', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(4, 1) },
  { id: 'brick-arch-1x5', name: '1×5 Arch', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(5, 1) },
  { id: 'brick-arch-1x6', name: '1×6 Arch', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(6, 1) },

  // Inverted bricks
  { id: 'brick-inverted-2x2', name: '2×2 Inverted Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(2, 2) },
  { id: 'brick-inverted-3x3', name: '3×3 Inverted Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(3, 3) },
  { id: 'brick-inverted-4x4', name: '4×4 Inverted Brick', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(4, 4) },

  // Cone bricks
  { id: 'brick-cone-2x2', name: '2×2 Cone', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(2, 2, 2), shape: 'cone' },
  { id: 'brick-cone-3x3', name: '3×3 Cone', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(3, 3, 2), shape: 'cone' },
  { id: 'brick-cone-4x4', name: '4×4 Cone', category: BRICK_CATEGORIES.BASIC, dimensions: brickDim(4, 4, 2), shape: 'cone' },

  // ========== PLATES (40 variations) ==========
  { id: 'plate-1x1', name: '1×1 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(1, 1, 0.333) },
  { id: 'plate-1x2', name: '1×2 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(2, 1, 0.333) },
  { id: 'plate-1x3', name: '1×3 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(3, 1, 0.333) },
  { id: 'plate-1x4', name: '1×4 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(4, 1, 0.333) },
  { id: 'plate-1x6', name: '1×6 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(6, 1, 0.333) },
  { id: 'plate-1x8', name: '1×8 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(8, 1, 0.333) },
  { id: 'plate-1x10', name: '1×10 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(10, 1, 0.333) },
  { id: 'plate-1x12', name: '1×12 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(12, 1, 0.333) },

  { id: 'plate-2x2', name: '2×2 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(2, 2, 0.333) },
  { id: 'plate-2x3', name: '2×3 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(3, 2, 0.333) },
  { id: 'plate-2x4', name: '2×4 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(4, 2, 0.333) },
  { id: 'plate-2x6', name: '2×6 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(6, 2, 0.333) },
  { id: 'plate-2x8', name: '2×8 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(8, 2, 0.333) },
  { id: 'plate-2x10', name: '2×10 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(10, 2, 0.333) },
  { id: 'plate-2x12', name: '2×12 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(12, 2, 0.333) },

  { id: 'plate-4x4', name: '4×4 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(4, 4, 0.333) },
  { id: 'plate-4x6', name: '4×6 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(6, 4, 0.333) },
  { id: 'plate-4x8', name: '4×8 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(8, 4, 0.333) },
  { id: 'plate-4x10', name: '4×10 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(10, 4, 0.333) },
  { id: 'plate-6x6', name: '6×6 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(6, 6, 0.333) },
  { id: 'plate-6x8', name: '6×8 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(8, 6, 0.333) },
  { id: 'plate-6x10', name: '6×10 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(10, 6, 0.333) },
  { id: 'plate-8x8', name: '8×8 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(8, 8, 0.333) },
  { id: 'plate-8x16', name: '8×16 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(16, 8, 0.333) },
  { id: 'plate-16x16', name: '16×16 Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(16, 16, 0.333) },

  // Round plates
  { id: 'plate-round-1x1', name: '1×1 Round Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(1, 1, 0.333), shape: 'cylinder' },
  { id: 'plate-round-2x2', name: '2×2 Round Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(2, 2, 0.333), shape: 'cylinder' },
  { id: 'plate-round-3x3', name: '3×3 Round Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(3, 3, 0.333), shape: 'cylinder' },
  { id: 'plate-round-4x4', name: '4×4 Round Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(4, 4, 0.333), shape: 'cylinder' },
  { id: 'plate-round-6x6', name: '6×6 Round Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(6, 6, 0.333), shape: 'cylinder' },

  // Modified plates
  { id: 'plate-1x1-clip', name: '1×1 Plate with Clip', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(1, 1, 0.333) },
  { id: 'plate-1x2-handle', name: '1×2 Plate with Handle', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(2, 1, 0.333) },
  { id: 'plate-1x2-rail', name: '1×2 Plate with Rail', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(2, 1, 0.333) },
  { id: 'plate-2x2-wheel', name: '2×2 Plate with Wheel Holder', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(2, 2, 0.333) },
  { id: 'plate-2x2-pin', name: '2×2 Plate with Pin', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(2, 2, 0.333) },

  // Corner and special plates
  { id: 'plate-corner-2x2', name: '2×2 Corner Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(2, 2, 0.333) },
  { id: 'plate-corner-3x3', name: '3×3 Corner Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(3, 3, 0.333) },
  { id: 'plate-corner-4x4', name: '4×4 Corner Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(4, 4, 0.333) },
  { id: 'plate-octagon-4x4', name: '4×4 Octagonal Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(4, 4, 0.333) },
  { id: 'plate-hexagon-6x6', name: '6×6 Hexagonal Plate', category: BRICK_CATEGORIES.PLATES, dimensions: brickDim(6, 6, 0.333) },

  // ========== TILES (30 variations) ==========
  { id: 'tile-1x1', name: '1×1 Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(1, 1, 0.333) },
  { id: 'tile-1x2', name: '1×2 Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 1, 0.333) },
  { id: 'tile-1x3', name: '1×3 Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(3, 1, 0.333) },
  { id: 'tile-1x4', name: '1×4 Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(4, 1, 0.333) },
  { id: 'tile-1x6', name: '1×6 Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(6, 1, 0.333) },
  { id: 'tile-1x8', name: '1×8 Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(8, 1, 0.333) },

  { id: 'tile-2x2', name: '2×2 Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 2, 0.333) },
  { id: 'tile-2x3', name: '2×3 Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(3, 2, 0.333) },
  { id: 'tile-2x4', name: '2×4 Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(4, 2, 0.333) },
  { id: 'tile-4x4', name: '4×4 Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(4, 4, 0.333) },
  { id: 'tile-4x6', name: '4×6 Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(6, 4, 0.333) },

  // Round tiles
  { id: 'tile-round-1x1', name: '1×1 Round Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(1, 1, 0.333), shape: 'cylinder' },
  { id: 'tile-round-2x2', name: '2×2 Round Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 2, 0.333), shape: 'cylinder' },

  // Modified tiles
  { id: 'tile-1x2-grille', name: '1×2 Tile with Grille', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 1, 0.333) },
  { id: 'tile-1x1-round-eye', name: '1×1 Round Tile with Eye', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(1, 1, 0.333), shape: 'cylinder' },
  { id: 'tile-1x2-computer', name: '1×2 Tile with Computer Print', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 1, 0.333) },
  { id: 'tile-2x2-corner', name: '2×2 Corner Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 2, 0.333) },

  // Angled tiles
  { id: 'tile-1x1-triangle', name: '1×1 Triangle Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(1, 1, 0.333) },
  { id: 'tile-2x2-triangle', name: '2×2 Triangle Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 2, 0.333) },
  { id: 'tile-1x2-angle', name: '1×2 Angle Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 1, 0.333) },
  { id: 'tile-1x3-angle', name: '1×3 Angle Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(3, 1, 0.333) },

  // Decorated tiles
  { id: 'tile-1x4-danger', name: '1×4 Tile with Danger Stripe', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(4, 1, 0.333) },
  { id: 'tile-2x2-center-stud', name: '2×2 Tile with Center Stud', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 2, 0.333) },
  { id: 'tile-1x2-clip', name: '1×2 Tile with Clip', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 1, 0.333) },
  { id: 'tile-1x1-stud', name: '1×1 Tile with Stud', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(1, 1, 0.333) },
  { id: 'tile-2x2-round-macaroni', name: '2×2 Round Macaroni Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 2, 0.333) },
  { id: 'tile-1x2-curved-top', name: '1×2 Tile with Curved Top', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 1, 0.333) },
  { id: 'tile-pentagonal', name: 'Pentagonal Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 2, 0.333) },
  { id: 'tile-quarter-circle', name: 'Quarter Circle Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 2, 0.333) },
  { id: 'tile-half-circle', name: 'Half Circle Tile', category: BRICK_CATEGORIES.TILES, dimensions: brickDim(2, 1, 0.333) },

  // ========== SLOPES (35 variations) ==========
  { id: 'slope-30-1x1', name: '1×1 Slope 30°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(1, 1) },
  { id: 'slope-30-1x2', name: '1×2 Slope 30°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 1) },
  { id: 'slope-30-1x3', name: '1×3 Slope 30°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(3, 1) },
  { id: 'slope-30-2x2', name: '2×2 Slope 30°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 2) },
  { id: 'slope-30-2x3', name: '2×3 Slope 30°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(3, 2) },
  { id: 'slope-30-2x4', name: '2×4 Slope 30°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(4, 2) },

  { id: 'slope-45-1x1', name: '1×1 Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(1, 1) },
  { id: 'slope-45-1x2', name: '1×2 Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 1) },
  { id: 'slope-45-1x3', name: '1×3 Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(3, 1) },
  { id: 'slope-45-1x4', name: '1×4 Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(4, 1) },
  { id: 'slope-45-2x2', name: '2×2 Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 2) },
  { id: 'slope-45-2x4', name: '2×4 Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(4, 2) },
  { id: 'slope-45-2x6', name: '2×6 Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(6, 2) },

  { id: 'slope-65-1x2', name: '1×2 Slope 65°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 1) },
  { id: 'slope-65-2x2', name: '2×2 Slope 65°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 2) },

  // Inverted slopes
  { id: 'slope-inv-45-1x2', name: '1×2 Inverted Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 1) },
  { id: 'slope-inv-45-2x2', name: '2×2 Inverted Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 2) },
  { id: 'slope-inv-45-2x4', name: '2×4 Inverted Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(4, 2) },

  // Double slopes
  { id: 'slope-double-45-1x2', name: '1×2 Double Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 1) },
  { id: 'slope-double-45-2x2', name: '2×2 Double Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 2) },

  // Corner slopes
  { id: 'slope-corner-45-2x2', name: '2×2 Corner Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 2) },
  { id: 'slope-corner-45-3x3', name: '3×3 Corner Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(3, 3) },
  { id: 'slope-corner-45-4x4', name: '4×4 Corner Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(4, 4) },
  { id: 'slope-inv-corner-2x2', name: '2×2 Inverted Corner Slope', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 2) },
  { id: 'slope-inv-corner-3x3', name: '3×3 Inverted Corner Slope', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(3, 3) },

  // Curved slopes
  { id: 'slope-curved-1x2', name: '1×2 Curved Slope', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 1) },
  { id: 'slope-curved-1x3', name: '1×3 Curved Slope', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(3, 1) },
  { id: 'slope-curved-1x4', name: '1×4 Curved Slope', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(4, 1) },
  { id: 'slope-curved-2x2', name: '2×2 Curved Slope', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 2) },
  { id: 'slope-curved-2x4', name: '2×4 Curved Slope', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(4, 2) },

  // Roof slopes
  { id: 'slope-roof-33-3x4', name: '3×4 Roof Slope 33°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(4, 3) },
  { id: 'slope-roof-45-2x2', name: '2×2 Roof Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(2, 2) },
  { id: 'slope-roof-45-3x3', name: '3×3 Roof Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(3, 3) },
  { id: 'slope-roof-45-6x4', name: '6×4 Roof Slope 45°', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(6, 4) },
  { id: 'slope-roof-tile-1x1', name: '1×1 Roof Tile', category: BRICK_CATEGORIES.SLOPES, dimensions: brickDim(1, 1, 0.333) },

  // ========== SPECIAL PIECES (25 variations) ==========
  { id: 'special-window-1x2x2', name: '1×2×2 Window', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(2, 1, 2) },
  { id: 'special-window-1x4x3', name: '1×4×3 Window', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(4, 1, 3) },
  { id: 'special-door-1x4x5', name: '1×4×5 Door', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(4, 1, 5) },
  { id: 'special-door-1x4x6', name: '1×4×6 Door', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(4, 1, 6) },

  { id: 'special-fence-1x4x2', name: '1×4×2 Fence', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(4, 1, 2) },
  { id: 'special-railing-1x4x2', name: '1×4×2 Railing', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(4, 1, 2) },
  { id: 'special-ladder-1x2x5', name: '1×2×5 Ladder', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(2, 1, 5) },

  { id: 'special-wheel-small', name: 'Small Wheel', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(2, 2, 1), shape: 'cylinder' },
  { id: 'special-wheel-medium', name: 'Medium Wheel', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(3, 3, 1), shape: 'cylinder' },
  { id: 'special-wheel-large', name: 'Large Wheel', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(4, 4, 1), shape: 'cylinder' },

  { id: 'special-propeller-2-blade', name: '2-Blade Propeller', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(4, 4, 0.5) },
  { id: 'special-propeller-3-blade', name: '3-Blade Propeller', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(4, 4, 0.5) },
  { id: 'special-propeller-4-blade', name: '4-Blade Propeller', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(4, 4, 0.5) },

  { id: 'special-antenna', name: 'Antenna', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(1, 1, 4) },
  { id: 'special-flag-wavy', name: 'Wavy Flag', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(4, 2, 0.1) },
  { id: 'special-flag-triangle', name: 'Triangle Flag', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(3, 2, 0.1) },

  { id: 'special-plant-small', name: 'Small Plant', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(1, 1, 2) },
  { id: 'special-plant-large', name: 'Large Plant', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(2, 2, 3) },
  { id: 'special-tree-trunk', name: 'Tree Trunk', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(2, 2, 6) },
  { id: 'special-tree-foliage', name: 'Tree Foliage', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(4, 4, 4) },

  { id: 'special-rock-1x1', name: '1×1 Rock', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(1, 1, 1) },
  { id: 'special-rock-2x2', name: '2×2 Rock', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(2, 2, 1.5) },
  { id: 'special-rock-crystal', name: 'Crystal Rock', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(1, 1, 2) },

  { id: 'special-dish-2x2', name: '2×2 Dish', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(2, 2, 0.5) },
  { id: 'special-dish-3x3', name: '3×3 Dish', category: BRICK_CATEGORIES.SPECIAL, dimensions: brickDim(3, 3, 0.5) },

  // ========== TECHNIC (20 variations) ==========
  { id: 'technic-brick-1x2', name: 'Technic Brick 1×2', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(2, 1) },
  { id: 'technic-brick-1x4', name: 'Technic Brick 1×4', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(4, 1) },
  { id: 'technic-brick-1x6', name: 'Technic Brick 1×6', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(6, 1) },
  { id: 'technic-brick-1x8', name: 'Technic Brick 1×8', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(8, 1) },
  { id: 'technic-brick-1x12', name: 'Technic Brick 1×12', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(12, 1) },
  { id: 'technic-brick-1x16', name: 'Technic Brick 1×16', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(16, 1) },

  { id: 'technic-pin', name: 'Technic Pin', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(0.5, 0.5, 1) },
  { id: 'technic-pin-long', name: 'Long Technic Pin', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(0.5, 0.5, 2) },
  { id: 'technic-axle-2', name: 'Technic Axle 2', category: BRICK_CATEGORIES.TECHNIC, dimensions: { width: 0.2, height: 0.8, depth: 0.2 } },
  { id: 'technic-axle-4', name: 'Technic Axle 4', category: BRICK_CATEGORIES.TECHNIC, dimensions: { width: 0.2, height: 1.6, depth: 0.2 } },
  { id: 'technic-axle-6', name: 'Technic Axle 6', category: BRICK_CATEGORIES.TECHNIC, dimensions: { width: 0.2, height: 2.4, depth: 0.2 } },
  { id: 'technic-axle-8', name: 'Technic Axle 8', category: BRICK_CATEGORIES.TECHNIC, dimensions: { width: 0.2, height: 3.2, depth: 0.2 } },

  { id: 'technic-gear-8', name: '8-Tooth Gear', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(2, 2, 1), shape: 'cylinder' },
  { id: 'technic-gear-16', name: '16-Tooth Gear', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(3, 3, 1), shape: 'cylinder' },
  { id: 'technic-gear-24', name: '24-Tooth Gear', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(4, 4, 1), shape: 'cylinder' },

  { id: 'technic-connector-1x3', name: 'Technic Connector 1×3', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(3, 1) },
  { id: 'technic-connector-angle', name: 'Technic Angle Connector', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(2, 2) },
  { id: 'technic-lift-arm-1x3', name: 'Technic Lift Arm 1×3', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(3, 1) },
  { id: 'technic-lift-arm-1x5', name: 'Technic Lift Arm 1×5', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(5, 1) },
  { id: 'technic-lift-arm-1x7', name: 'Technic Lift Arm 1×7', category: BRICK_CATEGORIES.TECHNIC, dimensions: brickDim(7, 1) },
]

/**
 * Available brick colors with child-friendly names
 */
export const BRICK_COLORS = {
  RED: { name: 'Red', hex: '#CE2029' },
  BLUE: { name: 'Blue', hex: '#0D69AB' },
  YELLOW: { name: 'Yellow', hex: '#F7D117' },
  GREEN: { name: 'Green', hex: '#00852B' },
  ORANGE: { name: 'Orange', hex: '#F47B30' },
  PURPLE: { name: 'Purple', hex: '#7F3E96' },
  PINK: { name: 'Pink', hex: '#FC97AC' },
  LIME: { name: 'Lime', hex: '#A4C639' },
  CYAN: { name: 'Cyan', hex: '#00A3DA' },
  BROWN: { name: 'Brown', hex: '#6A3909' },
  TAN: { name: 'Tan', hex: '#DEC69C' },
  DARK_GRAY: { name: 'Dark Gray', hex: '#6B5A5A' },
  LIGHT_GRAY: { name: 'Light Gray', hex: '#9C9C9C' },
  BLACK: { name: 'Black', hex: '#1B2A34' },
  WHITE: { name: 'White', hex: '#FFFFFF' },
  DARK_GREEN: { name: 'Dark Green', hex: '#00551E' },
  DARK_BLUE: { name: 'Dark Blue', hex: '#143044' },
  LIGHT_BLUE: { name: 'Light Blue', hex: '#9FC3E9' },
  MAGENTA: { name: 'Magenta', hex: '#A83D72' },
  LAVENDER: { name: 'Lavender', hex: '#CDA4DE' },
}

/**
 * Get brick definition by ID
 */
export function getBrickDefinition(id) {
  return BRICK_DEFINITIONS.find(brick => brick.id === id)
}

/**
 * Get all bricks in a category
 */
export function getBricksByCategory(category) {
  return BRICK_DEFINITIONS.filter(brick => brick.category === category)
}

/**
 * Get all unique categories
 */
export function getAllCategories() {
  return Object.values(BRICK_CATEGORIES)
}

export default BRICK_DEFINITIONS
