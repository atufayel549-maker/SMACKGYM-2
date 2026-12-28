// Supplied photography and clean generated assets based on the owner's references.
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
  laboratory: { src: '/images/3edit-managed/performance-laboratory-v2.webp', alt: 'Illustrative recreation of a runner undergoing metabolic testing on a laboratory treadmill' },
  biomechanics: { src: '/images/3edit-managed/intelligence-athlete-v2.webp', alt: 'Illustrative athlete with motion capture markers performing an explosive running jump in a sports laboratory' },
  explosiveStrength: { src: '/images/3edit-managed/ecosystem-training-v2.webp', alt: 'Athlete performing a barbell clean in a sunlit training facility' },
  performanceTesting: { src: '/images/3edit-managed/ecosystem-progress-v2.webp', alt: 'Female athlete running through timing gates in a sports science laboratory' },
  acceleration: { src: '/images/3edit-managed/science-training.webp', alt: 'Athlete performing a resisted acceleration drill in a gym' },
  sprint: { src: '/images/3edit-managed/science-sprint.webp', alt: 'Sprinter with motion capture markers preparing to accelerate from starting blocks' },
  motion: { src: '/images/3edit-managed/science-motion.webp', alt: 'Athlete accelerating along an indoor track during a motion capture assessment' },
  scienceCoaching: { src: '/images/3edit-managed/science-coaching.webp', alt: 'Sports scientist reviewing movement data while an athlete is assessed' },
  meals: { src: '/images/3edit-managed/ecosystem-meals-v2.webp', alt: 'Grilled salmon, rice and roasted vegetables on a dark plate' },
  recovery: { src: '/images/3edit-managed/ecosystem-recovery-v2.webp', alt: 'Sports physiotherapist assisting an athlete with a leg stretch in a team locker room' },
}

export const sportVisuals = [
  { sport: 'Football', athlete: 'Cristiano Ronaldo', aspect: 'aspect-[4/5]', image: { src: '/images/3edit-managed/sport-football.webp', alt: 'Cristiano Ronaldo running on a football training pitch' } },
  { sport: 'Boxing', athlete: 'Anthony Joshua', aspect: 'aspect-[4/5]', image: { src: '/images/3edit-managed/sport-boxing.webp', alt: 'Anthony Joshua training with a punching bag' } },
  { sport: 'Cricket', athlete: 'Virat Kohli', aspect: 'aspect-[7/5]', image: { src: '/images/3edit-managed/sport-cricket-v2.webp', alt: 'Virat Kohli playing a cricket shot' } },
  { sport: 'Running', athlete: 'Noah Lyles', aspect: 'aspect-[7/5]', image: { src: '/images/3edit-managed/sport-running-v2.webp', alt: 'Noah Lyles sprinting during a track competition' } },
  { sport: 'Basketball', athlete: 'LeBron James', aspect: 'aspect-[4/5]', image: { src: '/images/3edit-managed/sport-basketball.webp', alt: 'LeBron James finishing a dunk' } },
  { sport: 'Fitness', athlete: 'Tia-Clair Toomey', aspect: 'aspect-[4/5]', image: { src: '/images/3edit-managed/sport-fitness.webp', alt: 'Tia-Clair Toomey lifting a barbell in competition' } },
  { sport: 'Badminton', athlete: '', aspect: 'aspect-[7/6]', image: { src: '/images/3edit-managed/sport-badminton-v2.webp', alt: 'Badminton athlete reaching for an overhead shot' } },
  { sport: 'Rugby', athlete: '', aspect: 'aspect-[7/6]', image: { src: '/images/3edit-managed/sport-rugby-v2.webp', alt: 'Rugby athlete carrying the ball during a match' } },
]
