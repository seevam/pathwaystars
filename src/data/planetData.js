export const planets = [
  {
    id: 'sun',
    name: 'The Sun',
    symbol: '☀️',
    order: 0,
    type: 'star',
    description: 'The Sun is a medium-sized star at the center of our solar system. It provides light and heat to all the planets!',
    facts: [
      'The Sun is 109 times wider than Earth',
      'It\'s about 4.6 billion years old',
      'The Sun is made of hydrogen and helium gas',
      'Its core temperature is 27 million degrees Fahrenheit'
    ],
    color: '#FDB813'
  },
  {
    id: 'mercury',
    name: 'Mercury',
    symbol: '☿️',
    order: 1,
    type: 'terrestrial',
    description: 'The smallest planet and closest to the Sun. Mercury has extreme temperatures - boiling hot during the day and freezing cold at night!',
    facts: [
      'Fastest orbit around the Sun (88 Earth days)',
      'No atmosphere or moons',
      'Temperature ranges from -290°F to 800°F',
      'A day on Mercury lasts 59 Earth days'
    ],
    color: '#8C7853'
  },
  {
    id: 'venus',
    name: 'Venus',
    symbol: '♀️',
    order: 2,
    type: 'terrestrial',
    description: 'The hottest planet in our solar system! Venus is covered in thick clouds of sulfuric acid.',
    facts: [
      'Hottest planet (900°F surface temperature)',
      'Spins backwards compared to most planets',
      'A day on Venus is longer than its year',
      'Often called Earth\'s "sister planet" due to similar size'
    ],
    color: '#FFC649'
  },
  {
    id: 'earth',
    name: 'Earth',
    symbol: '🌍',
    order: 3,
    type: 'terrestrial',
    description: 'Our home planet! The only known planet with life, liquid water, and a breathable atmosphere.',
    facts: [
      'About 71% of Earth\'s surface is covered in water',
      'Has one moon',
      'The only planet not named after a god',
      'Orbits the Sun at 67,000 mph'
    ],
    color: '#4169E1'
  },
  {
    id: 'mars',
    name: 'Mars',
    symbol: '♂️',
    order: 4,
    type: 'terrestrial',
    description: 'The Red Planet! Mars gets its color from iron oxide (rust) in its soil. Scientists are exploring Mars with rovers!',
    facts: [
      'Home to the largest volcano in the solar system',
      'Has two small moons: Phobos and Deimos',
      'A day on Mars is about 24.6 hours',
      'Scientists are looking for signs of ancient life'
    ],
    color: '#CD5C5C'
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    symbol: '♃',
    order: 5,
    type: 'gas giant',
    description: 'The largest planet in our solar system! Jupiter is so big that all other planets could fit inside it.',
    facts: [
      'Has at least 79 moons',
      'The Great Red Spot is a giant storm bigger than Earth',
      'Mostly made of hydrogen and helium',
      'Has faint rings'
    ],
    color: '#DAA520'
  },
  {
    id: 'saturn',
    name: 'Saturn',
    symbol: '♄',
    order: 6,
    type: 'gas giant',
    description: 'Famous for its beautiful rings made of ice and rock! Saturn is the second-largest planet.',
    facts: [
      'Has the most spectacular ring system',
      'At least 82 moons',
      'Light enough to float in water',
      'Winds can reach 1,100 mph'
    ],
    color: '#FAD5A5'
  },
  {
    id: 'uranus',
    name: 'Uranus',
    symbol: '♅',
    order: 7,
    type: 'ice giant',
    description: 'The tilted planet! Uranus rotates on its side, making it unique among all planets.',
    facts: [
      'Rotates on its side (tilted 98 degrees)',
      'Made of water, methane, and ammonia ices',
      'Has 27 known moons',
      'Appears blue-green due to methane'
    ],
    color: '#4FD0E0'
  },
  {
    id: 'neptune',
    name: 'Neptune',
    symbol: '♆',
    order: 8,
    type: 'ice giant',
    description: 'The windiest planet in our solar system! Neptune is dark, cold, and very far from the Sun.',
    facts: [
      'Strongest winds in the solar system (1,200 mph)',
      'Takes 165 Earth years to orbit the Sun',
      'Has 14 known moons',
      'Deep blue color from methane in its atmosphere'
    ],
    color: '#4169E1'
  }
];

export const constellations = [
  {
    id: 'big-dipper',
    name: 'Big Dipper',
    season: 'All Year',
    difficulty: 'easy',
    description: 'The Big Dipper is one of the easiest star patterns to find! It looks like a giant ladle or spoon.',
    stars: [
      { name: 'Dubhe', x: 100, y: 100 },
      { name: 'Merak', x: 150, y: 120 },
      { name: 'Phecda', x: 160, y: 180 },
      { name: 'Megrez', x: 130, y: 200 },
      { name: 'Alioth', x: 100, y: 220 },
      { name: 'Mizar', x: 70, y: 240 },
      { name: 'Alkaid', x: 50, y: 280 }
    ],
    funFact: 'The Big Dipper points to the North Star!'
  },
  {
    id: 'orion',
    name: 'Orion the Hunter',
    season: 'Winter',
    difficulty: 'easy',
    description: 'Orion is one of the most recognizable constellations. Look for three bright stars in a row - that\'s Orion\'s belt!',
    stars: [
      { name: 'Betelgeuse', x: 100, y: 80 },
      { name: 'Bellatrix', x: 200, y: 100 },
      { name: 'Alnitak', x: 120, y: 180 },
      { name: 'Alnilam', x: 150, y: 180 },
      { name: 'Mintaka', x: 180, y: 180 },
      { name: 'Rigel', x: 200, y: 280 },
      { name: 'Saiph', x: 100, y: 260 }
    ],
    funFact: 'Betelgeuse is a red supergiant star - one of the largest stars we can see!'
  }
];
