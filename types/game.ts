// types/game.ts

export type Era = 'rock-n-wrestling' | 'new-generation' | 'attitude-era' | 'ruthless-aggression' | 'tko-era'

export type TalentStatus = 'pushed' | 'midcard' | 'buried' | 'injured' | 'unhappy' | 'jumped-ship'

export type FeusdHeat = 'cold' | 'warm' | 'hot' | 'nuclear'

export interface BackstageIncident {
  id: string
  description: string
  options: {
    id: string
    label: string
    risk: 'safe' | 'bold' | 'scorched-earth'
    hint: string
  }[]
}

export interface Faction {
  id: string
  name: string
  leader: string
  members: string[]
  heat: number
  internalTension: number
}

export interface TagTeam {
  id: string
  name: string
  memberA: string
  memberB: string
  chemistry: number // 1.0 to 1.5 multiplier
  heat: number
}

export interface Talent {
  id: string
  name: string                      // ring name
  realName?: string
  role: 'champion' | 'main-eventer' | 'midcard' | 'enhancement' | 'manager'
  currentTitle?: string             // e.g. "WWF Championship"
  status: TalentStatus
  heat: number                      // 0–100 crowd reaction
  workrate: number                  // 0-100 ring skill
  loyalty: number                   // 0–100 likelihood of jumping to WCW
  contractExpiry: string            // e.g. "6 months"
  salary: number                    // weekly in $k
  wins?: number                     // track W/L record
  losses?: number                   // track W/L record
  notes: string[]
  faction?: string
  allies?: string[]
}

export interface Feud {
  id: string
  talentA: string
  talentB: string
  heat: FeusdHeat
  weeks: number                     // how long it's been running
  payoffScheduled?: string          // e.g. "WrestleMania match"
  notes: string[]
}

export interface PPVEvent {
  id: string
  name: string                      // e.g. "Royal Rumble 1998"
  date: string
  card: string[]                    // booked matches
  buyrate?: number                  // post-event, in thousands
  grossRevenue?: number
}

export interface TVDeal {
  network: string                   // e.g. "USA Network", "USA Network - RAW"
  show: string
  ratingTarget: number              // target weekly rating
  currentRating: number
  dealExpiry: string
  annualValue: number               // $M
}

export interface GameState {
  sessionId: string
  eraId: Era
  turn: number
  date: string                      // e.g. "February 1998"
  companyName: string               // WWF
  cashReserves: number              // $M
  weeklyRating: number              // current RAW/Nitro rating
  ppvBuyrate: number                // last PPV buyrate
  rosterSize: number
  talent: Talent[]
  feuds: Feud[]
  factions?: Faction[]
  tagTeams?: TagTeam[]
  activeIncident?: BackstageIncident
  upcomingPPV: PPVEvent
  tvDeals: TVDeal[]
  upgrades?: string[]               // Active production upgrades
  wcwThreatLevel: number            // 0–100, how much WCW is winning the Monday wars
  senateHeat: number                // 0–100, regulatory / steroid trial pressure
  boardHeat?: number                // 0-100, activist investor / governance scrutiny (TKO Era)
  streamEngagement?: number         // Minutes watched, replaces weeklyRating in TKO Era
  legacyLoyalty?: number            // 0-100, locker-room-wide old guard sentiment (TKO Era)
  stewardship?: number              // Hidden stat tracking long-term protection of tenured talent across eras
  lockerRoomMorale: number          // 0–100 (fixing typo from prompt)
  bookingSheet: BookingItem[]       // current RAW SHEET
  currentSceneTitle: string
  choices: Choice[]
  gameOver: boolean
  outcome?: 'empire-founded' | 'overextended' | 'bankrupt' | 'legacy-bridge' | 'stable-transition' | 'bleeding-talent' | 'the-screwjob-seed' | 'dominant' | 'pyrrhic-victory' | 'legal-reckoning' | 'sold' | 'content-machine' | 'the-independent-path' | 'governance-capture' | 'kades-company'
  narrative?: string
  speakerLines?: { character: string, line: string }[]
  historicalRatings?: number[]      // To track ratings history
  historicalNitroRatings?: number[] // To track Nitro ratings history
  pastShows?: PastShow[]            // History of booked cards
  metaArcs?: string[]               // Persistent storylines that span multiple turns
  activeAct?: number                // The current Act (1, 2, or 3) of the Era
  storylineProgress?: string        // UI description of current objective
  rivalNews?: string[]
}

export interface PastShow {
  turn: number
  date: string
  card: BookedSegment[]
  rating: number
}

export type SegmentType = 'Match' | 'Promo' | 'Backstage' | 'Cinematic'

export type SegmentStyle = 
  | '1v1' | 'Tag Team' | 'Triple Threat' | 'Steel Cage' | 'Hell in a Cell' | 'TLC' | 'Submission' | 'Hardcore' | 'Royal Rumble' | 'Elimination Chamber' | 'Survivor Series Elimination' | 'Distraction Finish' | 'Post-Match Beatdown'
  | 'In-Ring Promo' | 'Backstage Interview' | 'Contract Signing' | 'Video Package' | 'Face Turn Promo' | 'Heel Turn Promo' | 'Tag Team Formation' | 'Faction Formation' | 'Tag Team Breakup' | 'Shocking Betrayal' | 'Open Challenge' | 'Pipebomb Promo' | 'Shoot Interview' | 'Funeral / Eulogy' | 'Wedding Ceremony' | 'Championship Coronation' | 'Retirement Speech' | 'Apology Segment' | 'Musical Performance' | 'Highlight Reel / Talk Show' | 'Lie Detector Test' | 'In-Ring Debate' | 'Town Hall' | 'Call-out Promo' | 'Disrespect Rival Property' | 'Staredown'
  | 'Backstage Brawl' | 'Executive Meeting' | 'Parking Lot Assault' | 'Locker Room Confrontation' | 'Medical Facility Attack' | 'GM Office Demands' | 'Drive-By Assault' | 'Hostage Situation' | 'Superstar Arrested' | 'Limo Explosion' | 'Training Montage' | 'Contract Dispute' | 'Brawl in the Crowd' | 'Bar Room Brawl' | 'Pull-apart Brawl' | 'Sneak Attack' | 'Ambush During Entrance' | 'Locker Room Sabotage' | 'Kidnapping Angle' | 'Security Escort' | 'Confronting the Board' | 'House Invasion Angle'

export interface BookedSegment {
  id: string
  type: SegmentType
  style: SegmentStyle
  talentIds: string[]
  rating?: number
}

export interface BookingItem {
  id: string
  type: 'match' | 'angle' | 'promo' | 'contract' | 'appearance'
  description: string
  approved?: boolean
}

export interface Choice {
  id: string
  label: string
  risk: 'safe' | 'bold' | 'scorched-earth'
  category: 'financial' | 'talent' | 'creative' | 'pr' | 'legal'
  hint?: string
  expectedCost?: string      // e.g. "-$2M" or "+$500k"
  expectedMorale?: string    // e.g. "-10%" or "+5%"
}

export const SEGMENT_COSTS: Partial<Record<SegmentStyle, number>> = {
  'Royal Rumble': 0.50,
  'Elimination Chamber': 0.30,
  'Survivor Series Elimination': 0.10,
  'Steel Cage': 0.05,
  'Hell in a Cell': 0.15,
  'TLC': 0.05,
  'Hardcore': 0.02,
  'Limo Explosion': 0.05,
  'House Invasion Angle': 0.02,
  'Musical Performance': 0.05,
  'Wedding Ceremony': 0.02,
  'Funeral / Eulogy': 0.01,
}
