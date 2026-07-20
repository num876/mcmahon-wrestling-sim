import { Era } from './game'

export type CareerOrigin =
  | 'performance-center'
  | 'indie-veteran'
  | 'international-import'
  | 'second-generation'
  | 'celebrity-crossover'
  | 'nxt-champion'

export type BackgroundTrait =
  | 'natural-promo'
  | 'ring-technician'
  | 'look-first-monster'
  | 'crowd-connector'
  | 'locker-room-leader'

export type WrestlingStyle =
  | 'strong-style'
  | 'high-flyer'
  | 'technical'
  | 'powerhouse'
  | 'hardcore'
  | 'showman'

export type CareerAlignment = 'face' | 'heel'

export type CardPosition = 'dark-match' | 'pre-show' | 'opener' | 'lower-midcard' | 'midcard' | 'upper-midcard' | 'main-event'

export type CareerChoiceCategory = 'politic' | 'loyalty' | 'creative' | 'rivalry' | 'personal'

export type CareerBrand = 'indie' | 'nxt' | 'raw' | 'smackdown'

export interface PlayerWrestler {
  ringName: string
  realName: string
  origin: CareerOrigin
  backgroundTrait: BackgroundTrait
  wrestlingStyles: WrestlingStyle[] // pick 2
  alignment: CareerAlignment
  brand: CareerBrand
  heat: number // 0-100 crowd reaction
  workrate: number // 0-100 in-ring
  charisma: number // 0-100 promo/presence
  backstagePolitics: number // 0-100
  stamina: number // 0-100 injury resistance
  loyalty: number // 0-100 how mgmt views you
  fanConnection: number // 0-100 merch/social
  currentTitle?: string
  cardPosition: CardPosition
  faction?: string
  allies: string[]
  enemies: string[]
  socialMediaFollowers: number // in thousands
  injuries: string[]
  championshipsWon: number
  fiveStarMatches: number
  wrestleManiaMainEvents: number
}

export interface CareerMilestone {
  id: string
  label: string
  achieved: boolean
  turnAchieved?: number
}

export interface CareerChoice {
  id: string
  label: string
  risk: 'safe' | 'bold' | 'scorched-earth'
  category: CareerChoiceCategory
  hint?: string
  expectedHeat?: string
  expectedLoyalty?: string
}

export interface MatchMoment {
  id: string
  description: string
  options: {
    id: string
    label: string
    risk: 'safe' | 'bold' | 'scorched-earth'
    hint?: string
  }[]
}

export interface CareerState {
  sessionId: string
  eraId: Era
  mode: 'career'
  turn: number
  currentMonth: string
  week: number // 1-4
  upcomingPPV: string
  backstageLocation?: 'locker-room' | 'gm-office' | 'parking-lot' | 'catering'
  backstageHeat: number
  date: string
  player: PlayerWrestler
  currentFeud?: {
    opponent: string
    heat: 'cold' | 'warm' | 'hot' | 'nuclear'
    weeks: number
  }
  currentAngle?: string // what creative has pitched for you this week
  assignedMatch?: {
    opponent: string
    matchType: string
    isTitle: boolean
  }
  matchMoment?: MatchMoment | null // mid-match pivotal choice (null if no key moment)
  narrative?: string
  speakerLines?: { character: string; line: string }[]
  sceneTitle?: string
  choices: CareerChoice[]
  milestones: CareerMilestone[]
  metaArcs?: string[]
  arcStep?: number
  currentArc?: { id: string; name: string; week: number }
  crossroadsPending?: boolean
  rivalryPath?: 'fight' | 'join' | null
  messageHistory?: { role: 'user' | 'model' | 'assistant'; content: string }[]
  contractWeeksRemaining: number
  weeklySalary: number // in $k
  bankBalance: number // stored in $k
  trainingPoints: number
  lifestylePerks: string[]
  relationships: { name: string; affinity: number }[]
  pastMatches?: {
    turn: number
    opponent: string
    result: 'win' | 'loss' | 'draw'
    rating: number
  }[]
  gameOver: boolean
  gameOverReason?: 'released' | 'injury' | 'demoted' | 'walked-out' | 'retired'
  rosterContext: {
    name: string
    role: string
    heat: number
    title?: string
  }[]
}
