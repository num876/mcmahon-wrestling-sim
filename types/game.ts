// types/game.ts

export type Era = 'rock-n-wrestling' | 'new-generation' | 'attitude-era' | 'ruthless-aggression' | 'tko-era'

export type TalentStatus = 'pushed' | 'midcard' | 'buried' | 'injured' | 'unhappy' | 'jumped-ship'

export type FeusdHeat = 'cold' | 'warm' | 'hot' | 'nuclear'

export interface Talent {
  id: string
  name: string                      // ring name
  realName?: string
  role: 'champion' | 'main-eventer' | 'midcard' | 'enhancement' | 'manager'
  currentTitle?: string             // e.g. "WWF Championship"
  status: TalentStatus
  heat: number                      // 0–100 crowd reaction
  loyalty: number                   // 0–100 likelihood of jumping to WCW
  contractExpiry: string            // e.g. "6 months"
  salary: number                    // weekly in $k
  notes: string[]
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
  upcomingPPV: PPVEvent
  tvDeals: TVDeal[]
  wcwThreatLevel: number            // 0–100, how much WCW is winning the Monday wars
  senateHeat: number                // 0–100, regulatory / steroid trial pressure
  lockerRoomMorale: number          // 0–100 (fixing typo from prompt)
  bookingSheet: BookingItem[]       // current RAW SHEET
  currentSceneTitle: string
  choices: Choice[]
  gameOver: boolean
  outcome?: 'dominant' | 'bankrupt' | 'sold' | 'legacy-secured'
  narrative?: string
  speakerLines?: { character: string, line: string }[]
  historicalRatings?: number[]      // To track ratings history
  historicalNitroRatings?: number[] // To track Nitro ratings history
  pastShows?: PastShow[]            // History of booked cards
  metaArcs?: string[]               // Persistent storylines that span multiple turns
}

export interface PastShow {
  turn: number
  date: string
  card: BookedSegment[]
  rating: number
}

export type SegmentType = 'Match' | 'Promo' | 'Backstage'

export type SegmentStyle = 
  | '1v1' | 'Tag Team' | 'Triple Threat' | 'Steel Cage' | 'Hell in a Cell' | 'TLC' | 'Submission' | 'Hardcore'
  | 'In-Ring Promo' | 'Backstage Interview' | 'Contract Signing' | 'Video Package' | 'Face Turn Promo' | 'Heel Turn Promo' | 'Tag Team Formation' | 'Faction Formation' | 'Tag Team Breakup' | 'Shocking Betrayal' | 'Open Challenge' | 'Pipebomb Promo' | 'Shoot Interview' | 'Funeral / Eulogy' | 'Wedding Ceremony' | 'Championship Coronation' | 'Retirement Speech' | 'Apology Segment' | 'Musical Performance' | 'Highlight Reel / Talk Show' | 'Lie Detector Test'
  | 'Backstage Brawl' | 'Executive Meeting' | 'Parking Lot Assault' | 'Locker Room Confrontation' | 'Medical Facility Attack' | 'GM Office Demands' | 'Drive-By Assault' | 'Hostage Situation' | 'Superstar Arrested' | 'Limo Explosion' | 'Training Montage' | 'Contract Dispute' | 'Brawl in the Crowd' | 'Bar Room Brawl'

export interface BookedSegment {
  id: string
  type: SegmentType
  style: SegmentStyle
  talentIds: string[]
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
