// Existing project assets only. Null entries await the owner's approved images.
export interface HomeVisual {
  src: string
  alt: string
}

export const homeVisuals = {
  strength: {
    src: '/images/3edit-managed/pexels-tima-miroshnichenko-4d886811abc789482a6e.jpg',
    alt: 'Athlete performing an incline push-up on a training box in a dark gym',
  },
  movement: {
    src: '/images/3edit-managed/pexels-franco-monsalvo-7e41c8033a5c052fa5db.jpg',
    alt: 'Athlete working through an agility ladder on a football training field',
  },
  coaching: {
    src: '/images/3edit-managed/pexels-rdne-stock-project-ec1bb8ba862ccbe70f8b.jpg',
    alt: 'Boxer practising pad work with a coach',
  },
  boxing: {
    src: '/images/3edit-managed/pexels-yaroslav-shuraev-5a037738349edb2a12b3.jpg',
    alt: 'Athlete practising a boxing stance and punch inside a boxing ring',
  },
  cricket: {
    src: '/images/3edit-managed/pexels-princeton-dsouza-98986c12ed03c2e7f4eb.jpg',
    alt: 'Cricketer batting with a helmet, gloves and pads during a match',
  },
  rugby: {
    src: '/images/3edit-managed/pexels-stephen-leonardi-af7b0a1136a9d4b1fa0e.jpg',
    alt: 'Rugby player preparing to receive a pass on a grass pitch',
  },
  laboratory: null as HomeVisual | null,
  biomechanics: null as HomeVisual | null,
  explosiveStrength: null as HomeVisual | null,
  performanceTesting: null as HomeVisual | null,
  acceleration: null as HomeVisual | null,
  meals: null as HomeVisual | null,
  recovery: null as HomeVisual | null,
}

export const sportVisuals: { sport: string; image: HomeVisual | null }[] = [
  { sport: 'Football', image: homeVisuals.movement },
  { sport: 'Boxing', image: homeVisuals.boxing },
  { sport: 'Cricket', image: homeVisuals.cricket },
  { sport: 'Running', image: null },
  { sport: 'Basketball', image: null },
  { sport: 'Fitness', image: homeVisuals.strength },
  { sport: 'Badminton', image: null },
  { sport: 'Rugby', image: homeVisuals.rugby },
]
