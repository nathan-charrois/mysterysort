import { type SortPuzzle } from '~/components/Game/context/GameContext'
import {
  DAILY_FIRST_DATE_KEY,
  MIN_DAYS_SINCE_DAILY_START,
} from '~/constants'
import { getDaysBetween, toLocalDateKey } from '~/utils/date'

export const PUZZLES: SortPuzzle[] = [
  {
    name: 'Everyday Eight',
    catalogSlug: 'everyday-eight',
    number: 1,
    date: '2026-06-25',
    rule: 'Approximate density',
    answerLabel: 'Least dense to most dense',
    explanation: 'The order is based on approximate density in grams per cubic centimeter. Hollow or porous objects land much lower than compact solids.',
    items: [
      { id: 'ping-pong-ball', label: 'Ping-pong ball', value: 0.08, valueLabel: '0.08 g/cm3', note: 'Mostly enclosed air, so its effective density is very low.' },
      { id: 'cork', label: 'Cork', value: 0.24, valueLabel: '0.24 g/cm3', note: 'Cork floats easily because it is full of air pockets.' },
      { id: 'oak-wood', label: 'Oak wood', value: 0.75, valueLabel: '0.75 g/cm3', note: 'Dense for a wood, but still lighter than water.' },
      { id: 'ice-cube', label: 'Ice cube', value: 0.92, valueLabel: '0.92 g/cm3', note: 'Ice is slightly less dense than liquid water.' },
      { id: 'candle-wax', label: 'Candle wax', value: 0.95, valueLabel: '0.95 g/cm3', note: 'Most paraffin waxes sit just below water.' },
      { id: 'apple', label: 'Apple', value: 0.98, valueLabel: '0.98 g/cm3', note: 'An apple is close to water, which is why many varieties bob near the surface.' },
      { id: 'rubber-eraser', label: 'Rubber eraser', value: 1.2, valueLabel: '1.2 g/cm3', note: 'Rubber erasers are compact enough to sink.' },
      { id: 'aluminum-foil', label: 'Aluminum foil', value: 2.7, valueLabel: '2.70 g/cm3', note: 'The foil is thin, but the aluminum itself is much denser than the other items.' },
    ],
  },
  {
    name: 'Animal Clock',
    catalogSlug: 'animal-clock',
    number: 2,
    date: '2026-06-26',
    rule: 'Typical lifespan',
    answerLabel: 'Shortest typical lifespan to longest',
    explanation: 'The hidden axis is the usual or widely cited lifespan for each animal, using rough real-world averages rather than record ages.',
    items: [
      { id: 'housefly', label: 'Housefly', value: 0.08, valueLabel: 'About 1 month', note: 'Adult houseflies usually live only a few weeks.' },
      { id: 'mouse', label: 'Mouse', value: 2, valueLabel: 'About 2 years', note: 'Small rodents have fast lives compared with larger mammals.' },
      { id: 'rabbit', label: 'Rabbit', value: 8, valueLabel: 'About 8 years', note: 'Domestic rabbits often live several years with care.' },
      { id: 'dog', label: 'Dog', value: 13, valueLabel: 'About 13 years', note: 'Lifespan varies heavily by breed and size.' },
      { id: 'horse', label: 'Horse', value: 28, valueLabel: 'About 28 years', note: 'Many horses live into their twenties.' },
      { id: 'elephant', label: 'Elephant', value: 65, valueLabel: 'About 65 years', note: 'Elephants are among the longest-lived land mammals.' },
      { id: 'bowhead-whale', label: 'Bowhead whale', value: 200, valueLabel: 'Around 200 years', note: 'Bowhead whales are famous for exceptional longevity.' },
    ],
  },
  {
    name: 'Sour Lineup',
    catalogSlug: 'sour-lineup',
    number: 3,
    date: '2026-06-27',
    rule: 'Approximate pH',
    answerLabel: 'Most acidic to most basic',
    explanation: 'The answer sorts common liquids and mixtures by approximate pH. Lower pH means more acidic; higher pH means more basic.',
    items: [
      { id: 'lemon-juice', label: 'Lemon juice', value: 2.0, valueLabel: 'pH 2.0', note: 'Citric acid makes lemon juice strongly acidic.' },
      { id: 'cola', label: 'Cola', value: 2.5, valueLabel: 'pH 2.5', note: 'Carbonic and phosphoric acids make cola sharper than many expect.' },
      { id: 'vinegar', label: 'Vinegar', value: 2.9, valueLabel: 'pH 2.9', note: 'Acetic acid gives vinegar its sour bite.' },
      { id: 'tomato-juice', label: 'Tomato juice', value: 4.2, valueLabel: 'pH 4.2', note: 'Tomatoes are acidic, but milder than citrus or vinegar.' },
      { id: 'black-coffee', label: 'Black coffee', value: 5.0, valueLabel: 'pH 5.0', note: 'Coffee is mildly acidic.' },
      { id: 'milk', label: 'Milk', value: 6.7, valueLabel: 'pH 6.7', note: 'Milk sits just below neutral.' },
      { id: 'pure-water', label: 'Pure water', value: 7.0, valueLabel: 'pH 7.0', note: 'Pure water is the neutral reference point.' },
      { id: 'baking-soda-water', label: 'Baking soda water', value: 8.3, valueLabel: 'pH 8.3', note: 'Baking soda dissolved in water is mildly basic.' },
    ],
  },
  {
    name: 'Letter Cabinet',
    catalogSlug: 'letter-cabinet',
    number: 4,
    date: '2026-06-28',
    rule: 'Scrabble letter score',
    answerLabel: 'Lowest word score to highest',
    explanation: 'Each item is scored with standard English Scrabble letter values, then sorted from the lowest total to the highest total.',
    items: [
      { id: 'cat', label: 'cat', value: 5, valueLabel: '5 points', note: 'C is 3, A is 1, and T is 1.' },
      { id: 'ocean', label: 'ocean', value: 7, valueLabel: '7 points', note: 'Only C contributes more than 1 point.' },
      { id: 'bread', label: 'bread', value: 8, valueLabel: '8 points', note: 'B and D lift the total.' },
      { id: 'forest', label: 'forest', value: 9, valueLabel: '9 points', note: 'F is the biggest letter here at 4 points.' },
      { id: 'jungle', label: 'jungle', value: 14, valueLabel: '14 points', note: 'J is worth 8 points.' },
      { id: 'mystery', label: 'mystery', value: 15, valueLabel: '15 points', note: 'The two Ys add 8 points by themselves.' },
      { id: 'wizard', label: 'wizard', value: 19, valueLabel: '19 points', note: 'Z and W make this score jump.' },
      { id: 'puzzle', label: 'puzzle', value: 26, valueLabel: '26 points', note: 'Two Zs dominate the score.' },
    ],
  },
  {
    name: 'Fast Company',
    catalogSlug: 'fast-company',
    number: 5,
    date: '2026-06-29',
    rule: 'Approximate top speed',
    answerLabel: 'Slowest to fastest',
    explanation: 'The hidden axis is approximate top speed. The spread is intentionally wide, from a slow crawler to a high-speed diving bird.',
    items: [
      { id: 'garden-snail', label: 'Garden snail', value: 0.05, valueLabel: '0.05 km/h', note: 'A snail is dramatically slower than every other item here.' },
      { id: 'walking-person', label: 'Walking person', value: 5, valueLabel: '5 km/h', note: 'A comfortable human walking pace.' },
      { id: 'elephant', label: 'Elephant', value: 40, valueLabel: '40 km/h', note: 'Elephants can move quickly in short bursts.' },
      { id: 'house-cat', label: 'House cat', value: 48, valueLabel: '48 km/h', note: 'Domestic cats are fast sprinters.' },
      { id: 'racehorse', label: 'Racehorse', value: 70, valueLabel: '70 km/h', note: 'Racehorses edge past most household animals.' },
      { id: 'greyhound', label: 'Greyhound', value: 72, valueLabel: '72 km/h', note: 'Greyhounds are bred for sprint speed.' },
      { id: 'cheetah', label: 'Cheetah', value: 100, valueLabel: '100 km/h', note: 'Cheetahs are the fastest land animals.' },
      { id: 'peregrine-falcon', label: 'Peregrine falcon', value: 320, valueLabel: '320 km/h dive', note: 'In a hunting dive, the falcon leaves the land animals far behind.' },
    ],
  },
  {
    name: 'Kitchen Heat',
    catalogSlug: 'kitchen-heat',
    number: 6,
    date: '2026-06-30',
    rule: 'Approximate melting point',
    answerLabel: 'Lowest melting point to highest',
    explanation: 'The order follows approximate melting point. Familiar kitchen items bunch near room temperature before metals and salts jump much higher.',
    items: [
      { id: 'ice', label: 'Ice', value: 0, valueLabel: '0 C', note: 'Water ice melts at the freezing point of water.' },
      { id: 'coconut-oil', label: 'Coconut oil', value: 24, valueLabel: '24 C', note: 'Coconut oil can melt on a warm day.' },
      { id: 'butter', label: 'Butter', value: 32, valueLabel: '32 C', note: 'Butter softens and melts below body temperature.' },
      { id: 'chocolate', label: 'Chocolate', value: 34, valueLabel: '34 C', note: 'Chocolate is designed to melt close to body temperature.' },
      { id: 'candle-wax', label: 'Candle wax', value: 60, valueLabel: '60 C', note: 'Paraffin candle wax melts when heated well above room temperature.' },
      { id: 'beeswax', label: 'Beeswax', value: 64, valueLabel: '64 C', note: 'Beeswax generally melts a little above many candle waxes.' },
      { id: 'aluminum-foil', label: 'Aluminum foil', value: 660, valueLabel: '660 C', note: 'The metal in foil requires industrial-level heat to melt.' },
      { id: 'table-salt', label: 'Table salt', value: 801, valueLabel: '801 C', note: 'Salt has an even higher melting point than aluminum.' },
    ],
  },
  {
    name: 'Waiting Room',
    catalogSlug: 'waiting-room',
    number: 7,
    date: '2026-07-01',
    rule: 'Typical gestation period',
    answerLabel: 'Shortest pregnancy to longest',
    explanation: 'The hidden axis is typical gestation length. Smaller animals tend to be shorter, but the gaps are not evenly spaced.',
    items: [
      { id: 'mouse', label: 'Mouse', value: 20, valueLabel: '20 days', note: 'Mice have very short gestation periods.' },
      { id: 'rabbit', label: 'Rabbit', value: 31, valueLabel: '31 days', note: 'Rabbits are only pregnant for about a month.' },
      { id: 'cat', label: 'Cat', value: 64, valueLabel: '64 days', note: 'Domestic cats are usually pregnant for about two months.' },
      { id: 'goat', label: 'Goat', value: 150, valueLabel: '150 days', note: 'Goats carry for about five months.' },
      { id: 'human', label: 'Human', value: 280, valueLabel: '280 days', note: 'The common estimate is around forty weeks.' },
      { id: 'horse', label: 'Horse', value: 340, valueLabel: '340 days', note: 'Horse pregnancies last close to eleven months.' },
      { id: 'elephant', label: 'Elephant', value: 660, valueLabel: '660 days', note: 'Elephants have one of the longest mammal gestation periods.' },
    ],
  },
]

export function getAnswerItemIds(puzzle: SortPuzzle) {
  return puzzle.items.map(item => item.id)
}

export function getPuzzleByCatalogSlug(catalogSlug?: string) {
  return PUZZLES.find(puzzle => puzzle.catalogSlug === catalogSlug)
}

export function getDailyPuzzle(date = new Date()) {
  const daysSinceStart = Math.max(MIN_DAYS_SINCE_DAILY_START, getDaysBetween(DAILY_FIRST_DATE_KEY, toLocalDateKey(date)))
  return PUZZLES[daysSinceStart % PUZZLES.length]
}

export function getPuzzlePath(puzzle: SortPuzzle) {
  return `/${puzzle.catalogSlug}`
}
