// No external uuid dependency needed - use crypto.randomUUID() or Math.random
import type {
  CareerOrigin,
  BackgroundTrait,
  WrestlingStyle,
  CareerAlignment,
  CardPosition,
  CareerState,
  CareerMilestone,
  PlayerWrestler,
} from '@/types/career'

// ---------------------------------------------------------------------------
// Stat modifiers
// ---------------------------------------------------------------------------

interface StatBlock {
  heat: number
  workrate: number
  charisma: number
  backstagePolitics: number
  stamina: number
  loyalty: number
  fanConnection: number
}

const BASE_STATS: StatBlock = {
  heat: 40,
  workrate: 40,
  charisma: 40,
  backstagePolitics: 40,
  stamina: 40,
  loyalty: 40,
  fanConnection: 40,
}

const ORIGIN_MODIFIERS: Record<CareerOrigin, Partial<StatBlock>> = {
  'performance-center': { loyalty: 10 },
  'indie-veteran': { workrate: 15, loyalty: -10, heat: 5 },
  'international-import': { workrate: 20, charisma: -10 },
  'second-generation': { backstagePolitics: 15, heat: 10 },
  'celebrity-crossover': { charisma: 20, fanConnection: 25, workrate: -15 },
  'nxt-champion': { heat: 20, workrate: 10 },
}

const BACKGROUND_MODIFIERS: Record<BackgroundTrait, Partial<StatBlock>> = {
  'natural-promo': { charisma: 20, workrate: -10 },
  'ring-technician': { workrate: 20, charisma: -10 },
  'look-first-monster': { stamina: 15, heat: 10, workrate: -5 },
  'crowd-connector': { fanConnection: 20, heat: 10 },
  'locker-room-leader': { backstagePolitics: 15, loyalty: 10 },
}

// ---------------------------------------------------------------------------
// Starting card position by origin
// ---------------------------------------------------------------------------

const STARTING_POSITION: Record<CareerOrigin, CardPosition> = {
  'performance-center': 'dark-match',
  'indie-veteran': 'dark-match',
  'international-import': 'pre-show',
  'second-generation': 'pre-show',
  'celebrity-crossover': 'midcard',
  'nxt-champion': 'opener',
}

// ---------------------------------------------------------------------------
// Default milestones
// ---------------------------------------------------------------------------

function getDefaultMilestones(): CareerMilestone[] {
  return [
    { id: 'first-win', label: 'Win your first match', achieved: false },
    { id: 'first-promo', label: 'Cut your first live promo', achieved: false },
    { id: 'tv-debut', label: 'Debut on weekly TV', achieved: false },
    { id: 'first-feud', label: 'Enter your first feud', achieved: false },
    { id: 'ppv-match', label: 'Compete at a Premium Live Event', achieved: false },
    { id: 'midcard-title', label: 'Win a midcard championship', achieved: false },
    { id: 'main-event-show', label: 'Main event a weekly show', achieved: false },
    { id: 'faction-join', label: 'Join or form a faction', achieved: false },
    { id: 'turn-alignment', label: 'Turn face or heel', achieved: false },
    { id: 'royal-rumble', label: 'Enter the Royal Rumble', achieved: false },
    { id: 'rumble-winner', label: 'Win the Royal Rumble', achieved: false },
    { id: 'world-title-match', label: 'Challenge for a World Title', achieved: false },
    { id: 'world-champion', label: 'Become World Champion', achieved: false },
    { id: 'wrestlemania-match', label: 'Compete at WrestleMania', achieved: false },
    { id: 'wrestlemania-main', label: 'Main event WrestleMania', achieved: false },
    { id: 'five-star-match', label: 'Have a 5-star match', achieved: false },
    { id: 'social-1m', label: 'Reach 1 M social media followers', achieved: false },
    { id: 'hof-worthy', label: 'Cement a Hall of Fame legacy', achieved: false },
  ]
}

// ---------------------------------------------------------------------------
// TKO-era roster context (condensed, ~30 names)
// ---------------------------------------------------------------------------

function getTKORosterContext() {
  return [
    { name: 'Cody Rhodes', role: 'top-face', heat: 95, title: 'Undisputed WWE Championship' },
    { name: 'Roman Reigns', role: 'top-heel', heat: 98 },
    { name: 'Seth Rollins', role: 'main-eventer', heat: 92 },
    { name: 'Gunther', role: 'main-eventer', heat: 88, title: 'World Heavyweight Championship' },
    { name: 'CM Punk', role: 'main-eventer', heat: 94 },
    { name: 'Rhea Ripley', role: 'top-female', heat: 93, title: "Women's World Championship" },
    { name: 'Drew McIntyre', role: 'upper-midcard', heat: 85 },
    { name: 'LA Knight', role: 'upper-midcard', heat: 87 },
    { name: 'Bron Breakker', role: 'midcard', heat: 78, title: 'Intercontinental Championship' },
    { name: 'Jey Uso', role: 'upper-midcard', heat: 86 },
    { name: 'Finn Balor', role: 'midcard', heat: 74 },
    { name: 'Damian Priest', role: 'upper-midcard', heat: 80 },
    { name: 'Dominik Mysterio', role: 'midcard', heat: 76 },
    { name: 'Liv Morgan', role: 'female-midcard', heat: 82, title: "Women's Championship" },
    { name: 'Becky Lynch', role: 'top-female', heat: 90 },
    { name: 'Randy Orton', role: 'main-eventer', heat: 88 },
    { name: 'Sami Zayn', role: 'upper-midcard', heat: 84 },
    { name: 'Kevin Owens', role: 'upper-midcard', heat: 83 },
    { name: 'Bianca Belair', role: 'female-midcard', heat: 80 },
    { name: 'Iyo Sky', role: 'female-midcard', heat: 75 },
    { name: 'Jade Cargill', role: 'female-midcard', heat: 72 },
    { name: 'Jacob Fatu', role: 'midcard', heat: 79 },
    { name: 'John Cena', role: 'legend', heat: 96 },
    { name: 'Brock Lesnar', role: 'part-time', heat: 91 },
    { name: 'Logan Paul', role: 'part-time', heat: 70 },
    { name: 'Sheamus', role: 'midcard', heat: 73 },
    { name: 'Rey Mysterio', role: 'midcard', heat: 82 },
    { name: 'Charlotte Flair', role: 'top-female', heat: 85 },
    { name: 'R-Truth', role: 'comedy', heat: 77 },
    { name: 'Bayley', role: 'female-midcard', heat: 81 },
  ]
}

// ---------------------------------------------------------------------------
// Clamp utility
// ---------------------------------------------------------------------------

function clamp(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, value))
}

// ---------------------------------------------------------------------------
// Factory: createInitialCareerState
// ---------------------------------------------------------------------------

export interface CareerCreationInput {
  ringName: string
  realName: string
  origin: CareerOrigin
  backgroundTrait: BackgroundTrait
  wrestlingStyles: [WrestlingStyle, WrestlingStyle]
  alignment: CareerAlignment
}

export function createInitialCareerState(input: CareerCreationInput): CareerState {
  const originMods = ORIGIN_MODIFIERS[input.origin]
  const bgMods = BACKGROUND_MODIFIERS[input.backgroundTrait]

  const applyMods = (base: number, ...deltas: (number | undefined)[]): number =>
    clamp(deltas.reduce<number>((acc, d) => acc + (d ?? 0), base))

  const player: PlayerWrestler = {
    ringName: input.ringName,
    realName: input.realName,
    origin: input.origin,
    backgroundTrait: input.backgroundTrait,
    wrestlingStyles: input.wrestlingStyles,
    alignment: input.alignment,
    heat: applyMods(BASE_STATS.heat, originMods.heat, bgMods.heat),
    workrate: applyMods(BASE_STATS.workrate, originMods.workrate, bgMods.workrate),
    charisma: applyMods(BASE_STATS.charisma, originMods.charisma, bgMods.charisma),
    backstagePolitics: applyMods(
      BASE_STATS.backstagePolitics,
      originMods.backstagePolitics,
      bgMods.backstagePolitics
    ),
    stamina: applyMods(BASE_STATS.stamina, originMods.stamina, bgMods.stamina),
    loyalty: applyMods(BASE_STATS.loyalty, originMods.loyalty, bgMods.loyalty),
    fanConnection: applyMods(
      BASE_STATS.fanConnection,
      originMods.fanConnection,
      bgMods.fanConnection
    ),
    cardPosition: STARTING_POSITION[input.origin],
    socialMediaFollowers: 5, // 5k starting
    injuries: [],
  }

  const now = new Date()
  const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`

  return {
    sessionId: `career-${Date.now()}`,
    mode: 'career',
    turn: 0,
    date: 'July 2026',
    player,
    choices: [],
    milestones: getDefaultMilestones(),
    contractWeeksRemaining: 52,
    weeklySalary: 0.3,
    pastMatches: [],
    gameOver: false,
    rosterContext: getTKORosterContext(),
  }
}
