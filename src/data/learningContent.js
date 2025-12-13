export const learningPaths = {
  beginner: {
    id: 'beginner',
    name: 'Beginner Explorer',
    icon: '🚀',
    ageRange: 'Ages 8-9',
    description: 'Perfect for space-curious kids just starting their journey',
    topics: [
      {
        id: 'solar-system-basics',
        icon: '🪐',
        title: 'Our Solar System',
        description: 'Meet the Sun and all 8 planets in our cosmic neighborhood',
        difficulty: 'beginner',
        progress: 0,
        lessons: [
          'The Sun - Our Star',
          'Inner Planets (Mercury, Venus, Earth, Mars)',
          'Outer Planets (Jupiter, Saturn, Uranus, Neptune)',
          'Fun Planet Facts Quiz'
        ]
      },
      {
        id: 'moon-phases',
        icon: '🌙',
        title: 'Moon Phases',
        description: 'Learn why the Moon changes shape in the sky',
        difficulty: 'beginner',
        progress: 0,
        lessons: [
          'What is the Moon?',
          'Why does the Moon change shape?',
          'The 8 Moon Phases',
          'Moon Phase Challenge'
        ]
      },
      {
        id: 'stars-constellations',
        icon: '⭐',
        title: 'Stars & Constellations',
        description: 'Discover patterns in the night sky',
        difficulty: 'beginner',
        progress: 0,
        lessons: [
          'What are Stars?',
          'Finding the Big Dipper',
          'Orion the Hunter',
          'Make Your Own Constellation'
        ]
      },
      {
        id: 'day-night',
        icon: '☀️',
        title: 'Day and Night',
        description: 'Why do we have day and night?',
        difficulty: 'beginner',
        progress: 0,
        lessons: [
          'Earth\'s Rotation',
          'The Sun\'s Path Across the Sky',
          'Time Zones',
          'Day and Night Quiz'
        ]
      }
    ]
  },
  intermediate: {
    id: 'intermediate',
    name: 'Space Cadet',
    icon: '🛸',
    ageRange: 'Ages 10-12',
    description: 'Ready to dive deeper into space science',
    topics: [
      {
        id: 'gravity-orbits',
        icon: '🌍',
        title: 'Gravity & Orbits',
        description: 'How planets stay in motion around the Sun',
        difficulty: 'intermediate',
        progress: 0,
        lessons: [
          'What is Gravity?',
          'How Orbits Work',
          'Escape Velocity',
          'Gravity Challenge'
        ]
      },
      {
        id: 'telescope-science',
        icon: '🔭',
        title: 'Telescope Science',
        description: 'How telescopes help us see distant objects',
        difficulty: 'intermediate',
        progress: 0,
        lessons: [
          'Light and Lenses',
          'Reflector vs Refractor',
          'Magnification',
          'Telescope Design Challenge'
        ]
      },
      {
        id: 'space-missions',
        icon: '🚀',
        title: 'Space Missions',
        description: 'Explore famous missions to other worlds',
        difficulty: 'intermediate',
        progress: 0,
        lessons: [
          'Apollo Moon Missions',
          'Mars Rovers',
          'Voyager Spacecraft',
          'Design Your Mission'
        ]
      },
      {
        id: 'galaxies',
        icon: '🌌',
        title: 'Galaxies',
        description: 'Explore the Milky Way and beyond',
        difficulty: 'intermediate',
        progress: 0,
        lessons: [
          'Our Milky Way Galaxy',
          'Types of Galaxies',
          'The Andromeda Galaxy',
          'Galaxy Quiz'
        ]
      }
    ]
  },
  advanced: {
    id: 'advanced',
    name: 'Astronomer',
    icon: '🌠',
    ageRange: 'Ages 13-14',
    description: 'Advanced astronomy for serious stargazers',
    topics: [
      {
        id: 'stellar-evolution',
        icon: '💫',
        title: 'Life Cycle of Stars',
        description: 'From nebula to supernova',
        difficulty: 'advanced',
        progress: 0,
        lessons: [
          'Star Formation',
          'Main Sequence Stars',
          'Red Giants and Supernovas',
          'Black Holes and Neutron Stars'
        ]
      },
      {
        id: 'exoplanets',
        icon: '🪐',
        title: 'Exoplanets',
        description: 'Planets beyond our solar system',
        difficulty: 'advanced',
        progress: 0,
        lessons: [
          'How We Find Exoplanets',
          'The Habitable Zone',
          'Extreme Exoplanets',
          'Exoplanet Research Project'
        ]
      },
      {
        id: 'cosmology',
        icon: '🌌',
        title: 'Cosmology',
        description: 'The origin and fate of the universe',
        difficulty: 'advanced',
        progress: 0,
        lessons: [
          'The Big Bang Theory',
          'Dark Matter and Dark Energy',
          'The Expanding Universe',
          'Cosmology Challenge'
        ]
      },
      {
        id: 'astrophotography',
        icon: '📷',
        title: 'Astrophotography',
        description: 'Capture stunning images of the night sky',
        difficulty: 'advanced',
        progress: 0,
        lessons: [
          'Camera Settings for Night Sky',
          'Stacking Images',
          'Post-Processing Techniques',
          'Your First Astrophoto'
        ]
      }
    ]
  }
};

export const quizQuestions = {
  'solar-system-basics': [
    {
      question: 'Which planet is closest to the Sun?',
      options: ['Venus', 'Mercury', 'Earth', 'Mars'],
      correctAnswer: 'Mercury',
      explanation: 'Mercury is the smallest planet and the closest to the Sun!'
    },
    {
      question: 'How many planets are in our solar system?',
      options: ['7', '8', '9', '10'],
      correctAnswer: '8',
      explanation: 'There are 8 planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune'
    },
    {
      question: 'Which is the largest planet?',
      options: ['Saturn', 'Jupiter', 'Neptune', 'Uranus'],
      correctAnswer: 'Jupiter',
      explanation: 'Jupiter is the largest planet in our solar system - you could fit over 1,000 Earths inside it!'
    }
  ],
  'moon-phases': [
    {
      question: 'How long does it take the Moon to orbit Earth?',
      options: ['About 24 hours', 'About 7 days', 'About 27 days', 'About 365 days'],
      correctAnswer: 'About 27 days',
      explanation: 'The Moon takes about 27.3 days to complete one orbit around Earth'
    },
    {
      question: 'What causes the Moon phases?',
      options: ['Earth\'s shadow', 'The Moon\'s orbit position', 'Clouds covering the Moon', 'The Sun turning off'],
      correctAnswer: 'The Moon\'s orbit position',
      explanation: 'Moon phases are caused by the changing position of the Moon relative to the Sun and Earth'
    }
  ]
};
