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
    { id: 'first-match', label: 'First match in WWE', achieved: false },
    { id: 'first-win', label: 'First singles victory', achieved: false },
    { id: 'first-tv-match', label: 'First match on RAW or SmackDown', achieved: false },
    { id: 'first-promo', label: 'First live mic segment', achieved: false },
    { id: 'first-ppv', label: 'First PPV appearance', achieved: false },
    { id: 'first-title-shot', label: 'First championship match', achieved: false },
    { id: 'first-title-win', label: 'Won a championship for the first time', achieved: false },
    { id: 'first-main-event', label: 'Main evented a show', achieved: false },
    { id: 'wrestlemania-match', label: 'Competed at WrestleMania', achieved: false },
    { id: 'wrestlemania-main-event', label: 'Main evented WrestleMania', achieved: false },
    { id: 'five-star-match', label: 'Had a 5.0 rated match', achieved: false },
    { id: 'faction-joined', label: 'Joined a faction', achieved: false },
    { id: 'faction-betrayal', label: 'Betrayed or was betrayed by a faction', achieved: false },
    { id: 'viral-moment', label: 'Social media moment went mega-viral', achieved: false },
    { id: 'locker-room-leader', label: 'Recognized as a locker room leader', achieved: false },
    { id: 'feud-of-the-year', label: 'Had a feud rated nuclear that blew off at a major PPV', achieved: false },
    { id: 'royal-rumble-winner', label: 'Won the Royal Rumble match', achieved: false },
    { id: 'face-turn', label: 'Alignment changed to Face', achieved: false },
    { id: 'heel-turn', label: 'Alignment changed to Heel', achieved: false },
    { id: 'contract-renewed', label: 'Successfully negotiated a new contract', achieved: false },
    { id: 'comeback', label: 'Returned from a major injury', achieved: false },
    { id: 'stood-alone-vs-judgment-day', label: 'Survived Judgment Day rivalry on your own', achieved: false },
    { id: 'sold-out', label: 'Joined Judgment Day after being targeted', achieved: false },
    { id: 'judgment-day-insider', label: 'Survived the internal power struggle inside Judgment Day', achieved: false },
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
  eraId: import('@/types/game').Era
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

  const isIndie = input.origin === 'indie-veteran'

  const player: PlayerWrestler = {
    ringName: input.ringName,
    realName: input.realName,
    origin: input.origin,
    backgroundTrait: input.backgroundTrait,
    wrestlingStyles: input.wrestlingStyles,
    alignment: input.alignment,
    brand: isIndie ? 'indie' : 'nxt',
    allies: [],
    enemies: [],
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
    championshipsWon: 0,
    fiveStarMatches: 0,
    wrestleManiaMainEvents: 0,
  }


  return {
    sessionId: `career-${Date.now()}`,
    eraId: input.eraId,
    mode: 'career',
    turn: 0,
    currentMonth: 'January',
    week: 1,
    upcomingPPV: isIndie ? 'Indie SuperShow' : 'NXT Vengeance Day',
    date: 'January 1997', // The prompt will dynamically handle the exact date based on eraId
    player,
    backstageHeat: 0,
    narrative: isIndie 
      ? `You're wrestling for 50 bucks and a hotdog in a freezing gymnasium. The indie circuit is unforgiving, but you know you're better than this. It's time to make enough noise to get a WWE contract. Where do you start?`
      : `You've just arrived at the WWE Performance Center. Shawn Michaels shakes your hand in the corridor. "The hard work starts today," he says. The NXT locker room is full of hungry talent. What's your first move?`,
    choices: [],
    milestones: getDefaultMilestones(),
    contractWeeksRemaining: 52,
    weeklySalary: isIndie ? 0.2 : 1, // Start at $200 for indies, $1k for NXT
    bankBalance: 0,
    trainingPoints: 0,
    lifestylePerks: [],
    relationships: [],
    metaArcs: [],
    arcStep: 0,
    rivalryPath: null,
    messageHistory: [],
    pastMatches: [],
    gameOver: false,
    rosterContext: getTKORosterContext(),
  }
}
