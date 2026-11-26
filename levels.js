/**
 * ChronoCraft: Level Layouts & Temporal Puzzle Definitions
 * Each level defines:
 * - spawn: {x, y}
 * - exit: {x, y, w, h}
 * - ancientBlocks: [{x, y, w, h, type}] (stone, vines, hazards)
 * - modernBlocks: [{x, y, w, h, type}] (cyber-metal, laser-barriers, jump-boosters)
 * - sharedBlocks: [{x, y, w, h, type}] (eternal bedrock platforms)
 * - shards: [{x, y, era: 'ancient'|'modern'|'both'}]
 */

const LEVELS = [
  // =========================================================================
  // LEVEL 1: Temporal Awakening (Introduction to Shifting)
  // =========================================================================
  {
    name: "Temporal Awakening",
    hint: "Notice the crumbling ruins ahead. Shift time with SPACE to walk across the futuristic alloy walkway!",
    spawn: { x: 60, y: 380 },
    exit: { x: 880, y: 360, w: 40, h: 60 },
    sharedBlocks: [
      { x: 0, y: 440, w: 240, h: 100, type: "ground" },
      { x: 780, y: 420, w: 180, h: 120, type: "ground" }
    ],
    ancientBlocks: [
      { x: 280, y: 390, w: 110, h: 25, type: "ancient_stone" },
      { x: 610, y: 380, w: 120, h: 25, type: "ancient_stone" }
    ],
    modernBlocks: [
      { x: 410, y: 380, w: 180, h: 25, type: "cyber_metal" }
    ],
    hazards: {
      ancient: [],
      modern: []
    },
    shards: [
      { id: 1, x: 330, y: 340, era: "ancient" },
      { id: 2, x: 500, y: 330, era: "modern" },
      { id: 3, x: 670, y: 330, era: "both" }
    ]
  },

  // =========================================================================
  // LEVEL 2: The Sunken Canyon (Mid-Air Momentum Shift)
  // =========================================================================
  {
    name: "The Sunken Canyon",
    hint: "Jump from an Ancient platform and hit SPACE mid-air to land on a Modern energy beam!",
    spawn: { x: 50, y: 360 },
    exit: { x: 890, y: 160, w: 40, h: 60 },
    sharedBlocks: [
      { x: 0, y: 420, w: 160, h: 120, type: "ground" },
      { x: 850, y: 220, w: 110, h: 320, type: "ground" }
    ],
    ancientBlocks: [
      { x: 220, y: 370, w: 90, h: 22, type: "ancient_stone" },
      { x: 440, y: 290, w: 100, h: 22, type: "ancient_stone" },
      { x: 680, y: 210, w: 90, h: 22, type: "ancient_stone" }
    ],
    modernBlocks: [
      { x: 330, y: 330, w: 90, h: 20, type: "cyber_metal" },
      { x: 560, y: 250, w: 100, h: 20, type: "cyber_metal" }
    ],
    hazards: {
      ancient: [
        { x: 160, y: 510, w: 690, h: 30, type: "acid_water" }
      ],
      modern: [
        { x: 160, y: 510, w: 690, h: 30, type: "plasma_grid" }
      ]
    },
    shards: [
      { id: 4, x: 265, y: 325, era: "ancient" },
      { id: 5, x: 375, y: 285, era: "modern" },
      { id: 6, x: 610, y: 205, era: "modern" }
    ]
  },

  // =========================================================================
  // LEVEL 3: Paradox Spire (Alternating Hazards & Boosters)
  // =========================================================================
  {
    name: "Paradox Spire",
    hint: "Laser security sweeps the modern era. Shift to ancient stone to sneak underneath, then shift back for speed pads!",
    spawn: { x: 60, y: 400 },
    exit: { x: 890, y: 360, w: 40, h: 60 },
    sharedBlocks: [
      { x: 0, y: 460, w: 150, h: 80, type: "ground" },
      { x: 840, y: 420, w: 120, h: 120, type: "ground" },
      { x: 460, y: 360, w: 70, h: 180, type: "ground" }
    ],
    ancientBlocks: [
      { x: 190, y: 410, w: 110, h: 22, type: "ancient_stone" },
      { x: 330, y: 340, w: 90, h: 22, type: "ancient_stone" },
      { x: 570, y: 380, w: 100, h: 22, type: "ancient_stone" },
      { x: 710, y: 320, w: 90, h: 22, type: "ancient_stone" }
    ],
    modernBlocks: [
      { x: 230, y: 310, w: 120, h: 20, type: "cyber_metal" },
      { x: 630, y: 340, w: 140, h: 20, type: "cyber_metal" },
      { x: 370, y: 420, w: 60, h: 16, type: "boost_pad" } // Launches player upwards!
    ],
    hazards: {
      ancient: [
        { x: 200, y: 515, w: 260, h: 25, type: "ancient_spikes" },
        { x: 530, y: 515, w: 310, h: 25, type: "ancient_spikes" }
      ],
      modern: [
        { x: 330, y: 260, w: 80, h: 12, type: "laser_barrier" },
        { x: 680, y: 280, w: 90, h: 12, type: "laser_barrier" },
        { x: 150, y: 515, w: 690, h: 25, type: "plasma_grid" }
      ]
    },
    shards: [
      { id: 7, x: 270, y: 265, era: "modern" },
      { id: 8, x: 495, y: 310, era: "both" },
      { id: 9, x: 755, y: 275, era: "ancient" }
    ]
  },

  // =========================================================================
  // LEVEL 4: Vertigo Reactor (Vertical Ascent & Gravity Pads)
  // =========================================================================
  {
    name: "Vertigo Reactor",
    hint: "Climb the tower by rapidly phasing through solid walls before you fall into the reactor core!",
    spawn: { x: 80, y: 450 },
    exit: { x: 80, y: 90, w: 50, h: 60 },
    sharedBlocks: [
      { x: 0, y: 500, w: 960, h: 40, type: "ground" },
      { x: 40, y: 150, w: 140, h: 20, type: "ground" }
    ],
    ancientBlocks: [
      { x: 190, y: 430, w: 100, h: 20, type: "ancient_stone" },
      { x: 360, y: 330, w: 110, h: 20, type: "ancient_stone" },
      { x: 530, y: 230, w: 110, h: 20, type: "ancient_stone" },
      { x: 700, y: 140, w: 120, h: 20, type: "ancient_stone" }
    ],
    modernBlocks: [
      { x: 270, y: 380, w: 100, h: 18, type: "cyber_metal" },
      { x: 450, y: 280, w: 100, h: 18, type: "cyber_metal" },
      { x: 620, y: 180, w: 100, h: 18, type: "cyber_metal" },
      { x: 360, y: 140, w: 180, h: 18, type: "cyber_metal" },
      { x: 210, y: 150, w: 100, h: 18, type: "boost_pad" }
    ],
    hazards: {
      ancient: [
        { x: 300, y: 480, w: 400, h: 20, type: "ancient_spikes" }
      ],
      modern: [
        { x: 150, y: 480, w: 700, h: 20, type: "plasma_grid" },
        { x: 520, y: 260, w: 40, h: 8, type: "laser_barrier" }
      ]
    },
    shards: [
      { id: 10, x: 315, y: 340, era: "modern" },
      { id: 11, x: 585, y: 190, era: "ancient" },
      { id: 12, x: 450, y: 95, era: "both" }
    ]
  },

  // =========================================================================
  // LEVEL 5: The Singularity Convergence (Final Master Test)
  // =========================================================================
  {
    name: "The Singularity Convergence",
    hint: "Master the rhythm. Every leap requires switching eras at the apex of flight!",
    spawn: { x: 50, y: 420 },
    exit: { x: 890, y: 100, w: 45, h: 60 },
    sharedBlocks: [
      { x: 0, y: 480, w: 130, h: 60, type: "ground" },
      { x: 850, y: 160, w: 110, h: 380, type: "ground" }
    ],
    ancientBlocks: [
      { x: 170, y: 420, w: 75, h: 20, type: "ancient_stone" },
      { x: 350, y: 340, w: 75, h: 20, type: "ancient_stone" },
      { x: 530, y: 260, w: 75, h: 20, type: "ancient_stone" },
      { x: 710, y: 180, w: 75, h: 20, type: "ancient_stone" }
    ],
    modernBlocks: [
      { x: 260, y: 380, w: 75, h: 18, type: "cyber_metal" },
      { x: 440, y: 300, w: 75, h: 18, type: "cyber_metal" },
      { x: 620, y: 220, w: 75, h: 18, type: "cyber_metal" },
      { x: 790, y: 140, w: 50, h: 18, type: "boost_pad" }
    ],
    hazards: {
      ancient: [
        { x: 130, y: 515, w: 720, h: 25, type: "acid_water" }
      ],
      modern: [
        { x: 130, y: 515, w: 720, h: 25, type: "plasma_grid" },
        { x: 380, y: 290, w: 20, h: 30, type: "laser_barrier" },
        { x: 560, y: 210, w: 20, h: 30, type: "laser_barrier" }
      ]
    },
    shards: [
      { id: 13, x: 295, y: 340, era: "modern" },
      { id: 14, x: 475, y: 260, era: "ancient" },
      { id: 15, x: 655, y: 180, era: "both" }
    ]
  }
];

window.LEVELS = LEVELS;
