export const achievements = [
  {
    id: 'first-steps',
    title: 'First Steps',
    icon: '🌟',
    description: 'Started your space journey',
    category: 'milestone',
    points: 10,
    unlocked: true
  },
  {
    id: 'planet-expert',
    title: 'Planet Expert',
    icon: '🪐',
    description: 'Learn about all 8 planets',
    category: 'learning',
    points: 50,
    unlocked: false
  },
  {
    id: 'moon-master',
    title: 'Moon Master',
    icon: '🌙',
    description: 'Complete all moon phase lessons',
    category: 'learning',
    points: 30,
    unlocked: false
  },
  {
    id: 'star-gazer',
    title: 'Star Gazer',
    icon: '⭐',
    description: 'Identify 5 constellations',
    category: 'explore',
    points: 40,
    unlocked: false
  },
  {
    id: 'telescope-builder',
    title: 'Telescope Builder',
    icon: '🔭',
    description: 'Complete telescope building guide',
    category: 'build',
    points: 100,
    unlocked: false
  },
  {
    id: 'quiz-champion',
    title: 'Quiz Champion',
    icon: '🏆',
    description: 'Score 100% on 5 quizzes',
    category: 'learning',
    points: 60,
    unlocked: false
  },
  {
    id: 'community-star',
    title: 'Community Star',
    icon: '✨',
    description: 'Share your first discovery',
    category: 'community',
    points: 25,
    unlocked: false
  },
  {
    id: 'explorer',
    title: 'Space Explorer',
    icon: '🚀',
    description: 'Complete a learning path',
    category: 'milestone',
    points: 150,
    unlocked: false
  }
];

export const telescopeBuildSteps = [
  {
    id: 1,
    title: 'Gather Your Materials',
    icon: '📋',
    description: 'Make sure you have all the parts needed for your telescope',
    materials: [
      'Two magnifying lenses (convex lenses)',
      'Cardboard tube or PVC pipe (about 12-18 inches)',
      'Smaller tube that fits inside the larger one',
      'Tape or glue',
      'Scissors or craft knife',
      'Ruler',
      'Optional: Paint for decoration'
    ],
    estimatedTime: '5 minutes',
    videoUrl: null
  },
  {
    id: 2,
    title: 'Prepare the Tubes',
    icon: '🔧',
    description: 'Get your tubes ready for the lenses',
    instructions: [
      'Cut the larger tube to about 12-14 inches long',
      'Make sure the smaller tube slides smoothly inside the larger one',
      'If needed, trim the smaller tube so about 4 inches sticks out',
      'Sand any rough edges carefully'
    ],
    estimatedTime: '10 minutes',
    videoUrl: null,
    safetyTip: 'Ask an adult for help when using scissors or craft knives!'
  },
  {
    id: 3,
    title: 'Install the Objective Lens',
    icon: '🔍',
    description: 'Add the larger lens to the front of your telescope',
    instructions: [
      'Take your larger lens (this is the objective lens)',
      'Place it at one end of the larger tube',
      'Secure it with tape or glue around the edges',
      'Make sure it\'s centered and secure'
    ],
    estimatedTime: '5 minutes',
    videoUrl: null,
    tip: 'The objective lens should be the larger of your two lenses'
  },
  {
    id: 4,
    title: 'Install the Eyepiece Lens',
    icon: '👁️',
    description: 'Add the smaller lens where you\'ll look through',
    instructions: [
      'Take your smaller lens (this is the eyepiece)',
      'Attach it to one end of the smaller tube',
      'Secure with tape, making sure it\'s centered',
      'This is the end you\'ll look through'
    ],
    estimatedTime: '5 minutes',
    videoUrl: null
  },
  {
    id: 5,
    title: 'Assemble Your Telescope',
    icon: '🔭',
    description: 'Put all the pieces together',
    instructions: [
      'Slide the smaller tube (with eyepiece) into the larger tube',
      'The lenses should face opposite directions',
      'Make sure the tubes can slide smoothly for focusing',
      'Test that nothing wobbles too much'
    ],
    estimatedTime: '5 minutes',
    videoUrl: null
  },
  {
    id: 6,
    title: 'Focus and Test',
    icon: '🎯',
    description: 'Learn how to use your new telescope',
    instructions: [
      'Point your telescope at something far away (NOT the Sun!)',
      'Look through the eyepiece',
      'Slide the inner tube in and out until the image is clear',
      'Practice focusing on different distant objects'
    ],
    estimatedTime: '10 minutes',
    videoUrl: null,
    safetyWarning: 'NEVER look at the Sun through your telescope! It can seriously damage your eyes.'
  },
  {
    id: 7,
    title: 'Decorate and Enjoy!',
    icon: '🎨',
    description: 'Make your telescope unique and start exploring',
    instructions: [
      'Decorate your telescope with paint or stickers',
      'Add your name or a cool space design',
      'Create a lens cap to protect your objective lens',
      'Start observing the Moon and planets!'
    ],
    estimatedTime: '15 minutes',
    videoUrl: null,
    tip: 'Keep a space journal to record what you see through your telescope!'
  }
];
