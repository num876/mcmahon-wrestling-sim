import { GameState } from '@/types/game'

export const ATTITUDE_INITIAL_STATE: Omit<GameState, 'sessionId'> = {
  eraId: 'attitude-era',
  turn: 0,
  date: 'January 1998',
  companyName: 'WWF',
  cashReserves: 14.2,
  weeklyRating: 3.1,
  ppvBuyrate: 280,
  rosterSize: 42,
  talent: [
    { id: 't1', name: 'Stone Cold Steve Austin', realName: 'Steve Williams', role: 'main-eventer', currentTitle: undefined, status: 'pushed', heat: 97, loyalty: 62, contractExpiry: '18 months', salary: 1.2, notes: [], workrate: 70 },
    { id: 't2', name: 'The Rock', realName: 'Dwayne Johnson', role: 'midcard', status: 'pushed', heat: 74, loyalty: 85, contractExpiry: '24 months', salary: 0.4, notes: ['Nation of Domination angle running', 'Ready for elevation'], workrate: 70 },
    { id: 't3', name: 'Shawn Michaels', realName: 'Michael Hickenbottom', role: 'champion', currentTitle: 'WWF Championship', status: 'pushed', heat: 81, loyalty: 55, contractExpiry: '12 months', salary: 1.0, notes: ['DX leader', 'Rumoured back injury', 'Political heat with Bret'], workrate: 70 },
    { id: 't4', name: 'Undertaker', realName: 'Mark Calaway', role: 'main-eventer', status: 'pushed', heat: 88, loyalty: 95, contractExpiry: '36 months', salary: 0.9, notes: ['Most loyal talent on roster'], workrate: 70 },
    { id: 't5', name: 'Triple H', realName: 'Paul Levesque', role: 'midcard', status: 'midcard', heat: 62, loyalty: 90, contractExpiry: '18 months', salary: 0.3, notes: ['DX member', 'Curtain Call heat still lingering', 'Has upside'], workrate: 70 },
    { id: 't6', name: 'Mick Foley', realName: 'Mick Foley', role: 'midcard', status: 'midcard', heat: 78, loyalty: 80, contractExpiry: '12 months', salary: 0.25, notes: ['Running three characters', 'Underused', 'Crowd loves him'], workrate: 70 },
    { id: 't7', name: 'Bret Hart', realName: 'Bret Hart', role: 'main-eventer', status: 'unhappy', heat: 82, loyalty: 18, contractExpiry: '2 months', salary: 1.5, notes: ['Montreal Screwjob fallout ACTIVE', 'WCW offer on the table', 'Will not work with Shawn'], workrate: 70 },
    { id: 't8', name: 'Kane', realName: 'Glenn Jacobs', role: 'main-eventer', status: 'pushed', heat: 85, loyalty: 95, contractExpiry: '24 months', salary: 0.5, notes: ['Monster heel', 'Undertaker feud'], workrate: 70 },
    { id: 't9', name: 'Ken Shamrock', realName: 'Ken Shamrock', role: 'midcard', status: 'pushed', heat: 70, loyalty: 80, contractExpiry: '12 months', salary: 0.6, notes: ['World\'s Most Dangerous Man'], workrate: 70 },
    { id: 't10', name: 'Owen Hart', realName: 'Owen Hart', role: 'midcard', status: 'unhappy', heat: 75, loyalty: 40, contractExpiry: '18 months', salary: 0.5, notes: ['Black Hart gimmick', 'Brother left for WCW'], workrate: 70 },
    { id: 't11', name: 'Road Dogg', realName: 'Brian James', role: 'midcard', status: 'pushed', heat: 80, loyalty: 85, contractExpiry: '24 months', salary: 0.3, notes: ['New Age Outlaws'], workrate: 70 },
    { id: 't12', name: 'Billy Gunn', realName: 'Monty Sopp', role: 'midcard', status: 'pushed', heat: 78, loyalty: 85, contractExpiry: '24 months', salary: 0.3, notes: ['New Age Outlaws'], workrate: 70 },
    { id: 't13', name: 'X-Pac', realName: 'Sean Waltman', role: 'midcard', status: 'pushed', heat: 75, loyalty: 90, contractExpiry: '12 months', salary: 0.4, notes: ['DX member', 'Just jumped from WCW'], workrate: 70 },
    { id: 't14', name: 'Faarooq', realName: 'Ron Simmons', role: 'midcard', status: 'midcard', heat: 65, loyalty: 90, contractExpiry: '12 months', salary: 0.5, notes: ['Nation of Domination leader'], workrate: 70 },
    { id: 't15', name: 'Vader', realName: 'Leon White', role: 'midcard', status: 'buried', heat: 60, loyalty: 70, contractExpiry: '6 months', salary: 0.6, notes: ['Fading monster'], workrate: 70 },
    { id: 't16', name: 'Goldust', realName: 'Dustin Runnels', role: 'midcard', status: 'midcard', heat: 68, loyalty: 85, contractExpiry: '18 months', salary: 0.4, notes: ['Bizarre push'], workrate: 70 },
    { id: 't17', name: 'Chris Jericho', realName: 'Chris Irvine', role: 'midcard', status: 'pushed', heat: 85, loyalty: 70, contractExpiry: '24 months', salary: 0.6, notes: ['Y2J gimmick'], workrate: 70 },
    { id: 't18', name: 'Big Show', realName: 'Paul Wight', role: 'main-eventer', status: 'pushed', heat: 80, loyalty: 80, contractExpiry: '36 months', salary: 1.0, notes: ['Former Giant'], workrate: 70 },
    { id: 't19', name: 'Val Venis', realName: 'Sean Morley', role: 'midcard', status: 'pushed', heat: 75, loyalty: 80, contractExpiry: '12 months', salary: 0.3, notes: ['Hello ladies'], workrate: 70 },
    { id: 't20', name: 'D\'Lo Brown', realName: 'A.C. Connor', role: 'midcard', status: 'pushed', heat: 72, loyalty: 85, contractExpiry: '18 months', salary: 0.3, notes: ['Nation member'], workrate: 70 },
    { id: 't21', name: 'The Godfather', realName: 'Charles Wright', role: 'midcard', status: 'pushed', heat: 78, loyalty: 90, contractExpiry: '12 months', salary: 0.3, notes: ['Ho train'], workrate: 70 },
    { id: 't22', name: 'Mark Henry', realName: 'Mark Henry', role: 'midcard', status: 'midcard', heat: 65, loyalty: 95, contractExpiry: '36 months', salary: 0.8, notes: ['Sexual Chocolate'], workrate: 70 },
    { id: 't23', name: 'Gangrel', realName: 'David Heath', role: 'midcard', status: 'midcard', heat: 70, loyalty: 80, contractExpiry: '12 months', salary: 0.3, notes: ['The Brood'], workrate: 70 },
    { id: 't24', name: 'Christian', realName: 'William Reso', role: 'midcard', status: 'midcard', heat: 75, loyalty: 90, contractExpiry: '24 months', salary: 0.3, notes: ['Edge\'s brother'], workrate: 70 },
  ],
  feuds: [
    { id: 'f1', talentA: 'Stone Cold Steve Austin', talentB: 'Mr McMahon', heat: 'nuclear', weeks: 4, payoffScheduled: 'WrestleMania XIV', notes: ['Player is the heel in this feud'] },
    { id: 'f2', talentA: 'Shawn Michaels', talentB: 'Undertaker', heat: 'hot', weeks: 8, payoffScheduled: 'Royal Rumble casket match', notes: [] },
    { id: 'f3', talentA: 'The Rock', talentB: 'Ken Shamrock', heat: 'warm', weeks: 2, notes: ['Nation of Domination angle'] }
  ],
  upcomingPPV: {
    id: 'rumble98',
    name: 'Royal Rumble 1998',
    date: 'January 18, 1998',
    card: ['Undertaker vs Shawn Michaels — Casket Match', 'Royal Rumble Match — 30 men', 'Intercontinental Title Match TBD']
  },
  tvDeals: [
    { network: 'USA Network', show: 'Monday Night RAW', ratingTarget: 3.8, currentRating: 3.1, dealExpiry: '18 months', annualValue: 12 }
  ],
  wcwThreatLevel: 68,
  senateHeat: 22,
  lockerRoomMorale: 58,
  bookingSheet: [
    { id: 'b1', type: 'promo', description: 'Austin opens RAW, stuns Vince again to build heat.' },
    { id: 'b2', type: 'match', description: 'The Rock vs Ken Shamrock (IC Title Qualifier) — Rock wins dirty.' },
    { id: 'b3', type: 'angle', description: 'DX spray paints Undertaker\'s casket backstage.' },
    { id: 'b4', type: 'contract', description: 'Renew Mick Foley contract (increase salary 15k).' }
  ],
  currentSceneTitle: 'Gorilla Position',
  choices: [
    { id: 'c1', label: 'Let Austin run wild, keep pushing the envelope', risk: 'safe', category: 'creative', hint: 'The crowd loves it, but the Senate is watching.' },
    { id: 'c2', label: 'Tell Michaels to drop the belt to Undertaker tonight', risk: 'bold', category: 'talent', hint: 'Michaels will throw a fit, but it protects him from Bret.' },
    { id: 'c3', label: 'Fire Bret Hart on the spot before he jumps', risk: 'scorched-earth', category: 'legal', hint: 'Morale will tank, but it sends a message.' }
  ],
  gameOver: false,
  narrative: 'You are standing in Gorilla position. The crowd is deafening. The Attitude Era has begun, but WCW is still winning the ratings war. Austin is waiting to go through the curtain.',
  speakerLines: [
    { character: 'Jim Ross', line: 'Vince, if we don\'t reign Austin in, the network is gonna have a fit.' },
    { character: 'Pat Patterson', line: 'Let him go out there, boss. It\'s what the people want.' }
  ],
  historicalRatings: [2.5, 2.6, 2.7, 2.9, 3.0, 3.1],
  historicalNitroRatings: [3.5, 3.4, 3.6, 3.8, 4.0, 4.1]
}

export const ROCK_N_WRESTLING_INITIAL_STATE: Omit<GameState, 'sessionId'> = {
  eraId: 'rock-n-wrestling',
  turn: 0,
  date: 'March 1984',
  companyName: 'WWF',
  cashReserves: 2.5,
  weeklyRating: 2.2,
  ppvBuyrate: 0,
  rosterSize: 35,
  talent: [
    { id: 't1', name: 'Hulk Hogan', realName: 'Terry Bollea', role: 'champion', currentTitle: 'WWF Championship', status: 'pushed', heat: 98, loyalty: 70, contractExpiry: '24 months', salary: 0.8, notes: ['Huge crossover appeal', 'Wants creative control'], workrate: 70 },
    { id: 't2', name: 'Roddy Piper', realName: 'Roderick Toombs', role: 'main-eventer', status: 'pushed', heat: 85, loyalty: 80, contractExpiry: '12 months', salary: 0.5, notes: ['Top heel', 'Refuses to be pinned cleanly'], workrate: 70 },
    { id: 't3', name: 'Andre the Giant', realName: 'Andre Roussimoff', role: 'main-eventer', status: 'pushed', heat: 92, loyalty: 95, contractExpiry: '36 months', salary: 1.0, notes: ['Undefeated streak', 'Locker room leader'], workrate: 70 },
    { id: 't4', name: 'Paul Orndorff', realName: 'Paul Orndorff', role: 'main-eventer', status: 'midcard', heat: 75, loyalty: 85, contractExpiry: '18 months', salary: 0.4, notes: ['Ready for a main event run'], workrate: 70 },
    { id: 't5', name: 'Macho Man Randy Savage', realName: 'Randy Poffo', role: 'main-eventer', status: 'pushed', heat: 90, loyalty: 90, contractExpiry: '24 months', salary: 0.6, notes: ['Incredible worker', 'Miss Elizabeth manager'], workrate: 70 },
    { id: 't6', name: 'Ricky Steamboat', realName: 'Richard Blood', role: 'midcard', status: 'pushed', heat: 82, loyalty: 85, contractExpiry: '12 months', salary: 0.4, notes: ['Pure babyface'], workrate: 70 },
    { id: 't7', name: 'Junkyard Dog', realName: 'Sylvester Ritter', role: 'midcard', status: 'pushed', heat: 88, loyalty: 90, contractExpiry: '24 months', salary: 0.5, notes: ['Huge pop from kids'], workrate: 70 },
    { id: 't8', name: 'Jimmy Snuka', realName: 'James Reiher', role: 'midcard', status: 'midcard', heat: 80, loyalty: 80, contractExpiry: '12 months', salary: 0.5, notes: ['High flyer'], workrate: 70 },
    { id: 't9', name: 'Greg Valentine', realName: 'John Wisniski', role: 'midcard', status: 'midcard', heat: 70, loyalty: 95, contractExpiry: '24 months', salary: 0.3, notes: ['Solid hand'], workrate: 70 },
    { id: 't10', name: 'Tito Santana', realName: 'Merced Solis', role: 'midcard', status: 'midcard', heat: 75, loyalty: 95, contractExpiry: '36 months', salary: 0.3, notes: ['Dependable worker'], workrate: 70 },
    { id: 't11', name: 'Iron Sheik', realName: 'Hossein Khosrow Ali Vaziri', role: 'midcard', status: 'midcard', heat: 85, loyalty: 80, contractExpiry: '12 months', salary: 0.4, notes: ['Foreign menace'], workrate: 70 },
    { id: 't12', name: 'King Kong Bundy', realName: 'Christopher Pallies', role: 'main-eventer', status: 'midcard', heat: 78, loyalty: 85, contractExpiry: '18 months', salary: 0.5, notes: ['Walking condominium'], workrate: 70 },
    { id: 't13', name: 'Don Muraco', realName: 'Don Muraco', role: 'midcard', status: 'midcard', heat: 75, loyalty: 80, contractExpiry: '12 months', salary: 0.4, notes: ['Magnificent'], workrate: 70 },
    { id: 't14', name: 'Big John Studd', realName: 'John Minton', role: 'midcard', status: 'pushed', heat: 80, loyalty: 85, contractExpiry: '24 months', salary: 0.5, notes: ['Heel monster'], workrate: 70 },
    { id: 't15', name: 'Brutus Beefcake', realName: 'Ed Leslie', role: 'midcard', status: 'midcard', heat: 75, loyalty: 100, contractExpiry: '36 months', salary: 0.4, notes: ['Hogan\'s friend'], workrate: 70 },
    { id: 't16', name: 'Koko B. Ware', realName: 'James Ware', role: 'enhancement', status: 'midcard', heat: 70, loyalty: 90, contractExpiry: '24 months', salary: 0.2, notes: ['Has a bird'], workrate: 70 },
    { id: 't17', name: 'Hillbilly Jim', realName: 'James Morris', role: 'midcard', status: 'midcard', heat: 85, loyalty: 95, contractExpiry: '24 months', salary: 0.3, notes: ['Hometown favorite'], workrate: 70 },
  ],
  feuds: [
    { id: 'f1', talentA: 'Hulk Hogan', talentB: 'Roddy Piper', heat: 'hot', weeks: 3, payoffScheduled: 'WrestleMania I', notes: ['MTV cross-promotion'] }
  ],
  upcomingPPV: {
    id: 'mania1',
    name: 'WrestleMania I',
    date: 'March 31, 1985',
    card: ['Hogan & Mr T vs Piper & Orndorff']
  },
  tvDeals: [
    { network: 'USA Network', show: 'Tuesday Night Titans', ratingTarget: 2.5, currentRating: 2.2, dealExpiry: '12 months', annualValue: 4 }
  ],
  wcwThreatLevel: 25, // JCP / NWA
  senateHeat: 5,
  lockerRoomMorale: 75,
  bookingSheet: [
    { id: 'b1', type: 'promo', description: 'Cyndi Lauper appears with Wendi Richter to build MTV heat.' },
    { id: 'b2', type: 'match', description: 'Hogan squashes a local jobber in 2 minutes.' },
    { id: 'b3', type: 'contract', description: 'Sign Mr. T for a WrestleMania appearance ($100k).' }
  ],
  currentSceneTitle: 'Madison Square Garden Backstage',
  choices: [
    { id: 'c1', label: 'Push the MTV connection, risk alienating traditional wrestling fans', risk: 'bold', category: 'pr', hint: 'Could pop ratings, but old-school territory fans might revolt.' },
    { id: 'c2', label: 'Keep it traditional, book a 20-minute broadway with technical wrestling', risk: 'safe', category: 'creative', hint: 'Keeps morale steady but won\'t move the needle.' },
    { id: 'c3', label: 'Raid the AWA for their top stars, offering massive guaranteed money', risk: 'scorched-earth', category: 'financial', hint: 'Drains cash instantly, but spikes heat and cripples rivals.' }
  ],
  gameOver: false,
  narrative: 'The dressing room smells of cigar smoke and baby oil. You\'ve bet the house on WrestleMania. The traditional promoters want to see you fail. Hulk is doing press in LA, and Piper is pacing the halls.',
  speakerLines: [
    { character: 'Pat Patterson', line: 'Vince, the NWA promoters are threatening to blacklist anyone who works for us.' },
    { character: 'Hulk Hogan', line: 'Let me tell ya something brother, we\'re taking this thing mainstream!' }
  ],
  historicalRatings: [1.8, 1.9, 2.0, 2.1, 2.2, 2.2],
  historicalNitroRatings: [2.0, 2.0, 2.1, 2.2, 2.1, 2.1]
}

export const NEW_GENERATION_INITIAL_STATE: Omit<GameState, 'sessionId'> = {
  eraId: 'new-generation',
  turn: 0,
  date: 'January 1993',
  companyName: 'WWF',
  cashReserves: 8.5,
  weeklyRating: 2.4,
  ppvBuyrate: 150,
  rosterSize: 30,
  talent: [
    { id: 't1', name: 'Bret Hart', realName: 'Bret Hart', role: 'champion', currentTitle: 'WWF Championship', status: 'pushed', heat: 88, loyalty: 90, contractExpiry: '24 months', salary: 0.7, notes: ['Workhorse champion', 'Frustrated with silly gimmicks'], workrate: 70 },
    { id: 't2', name: 'Shawn Michaels', realName: 'Michael Hickenbottom', role: 'main-eventer', currentTitle: 'Intercontinental', status: 'pushed', heat: 85, loyalty: 70, contractExpiry: '36 months', salary: 0.6, notes: ['Emerging superstar', 'Attitude problems backstage'], workrate: 70 },
    { id: 't3', name: 'Yokozuna', realName: 'Rodney Anoaʻi', role: 'main-eventer', status: 'pushed', heat: 78, loyalty: 85, contractExpiry: '12 months', salary: 0.5, notes: ['Monster heel push'], workrate: 70 },
    { id: 't4', name: 'Razor Ramon', realName: 'Scott Hall', role: 'midcard', status: 'pushed', heat: 80, loyalty: 75, contractExpiry: '18 months', salary: 0.4, notes: ['Getting hugely over with the crowd'], workrate: 70 },
    { id: 't5', name: 'Diesel', realName: 'Kevin Nash', role: 'main-eventer', status: 'pushed', heat: 82, loyalty: 75, contractExpiry: '24 months', salary: 0.5, notes: ['Shawn Michaels bodyguard', 'Next big thing'], workrate: 70 },
    { id: 't6', name: 'Undertaker', realName: 'Mark Calaway', role: 'main-eventer', status: 'pushed', heat: 90, loyalty: 95, contractExpiry: '36 months', salary: 0.8, notes: ['Most over character'], workrate: 70 },
    { id: 't7', name: 'Lex Luger', realName: 'Lawrence Pfohl', role: 'main-eventer', status: 'pushed', heat: 75, loyalty: 65, contractExpiry: '12 months', salary: 0.6, notes: ['The Narcissist gimmick'], workrate: 70 },
    { id: 't8', name: 'Bam Bam Bigelow', realName: 'Scott Charles Bigelow', role: 'midcard', status: 'midcard', heat: 70, loyalty: 85, contractExpiry: '18 months', salary: 0.4, notes: ['Agile big man'], workrate: 70 },
    { id: 't9', name: 'Doink the Clown', realName: 'Matt Osborne', role: 'midcard', status: 'pushed', heat: 72, loyalty: 80, contractExpiry: '12 months', salary: 0.3, notes: ['Evil clown gimmick'], workrate: 70 },
    { id: 't10', name: 'Tatanka', realName: 'Chris Chavis', role: 'midcard', status: 'pushed', heat: 78, loyalty: 85, contractExpiry: '24 months', salary: 0.3, notes: ['Undefeated streak'], workrate: 70 },
    { id: 't11', name: 'Crush', realName: 'Brian Adams', role: 'midcard', status: 'midcard', heat: 70, loyalty: 80, contractExpiry: '18 months', salary: 0.3, notes: ['Hawaiian gimmick'], workrate: 70 },
    { id: 't12', name: 'Owen Hart', realName: 'Owen Hart', role: 'midcard', status: 'midcard', heat: 75, loyalty: 90, contractExpiry: '36 months', salary: 0.4, notes: ['High flyer', 'Bret\'s brother'], workrate: 70 },
    { id: 't13', name: '1-2-3 Kid', realName: 'Sean Waltman', role: 'midcard', status: 'pushed', heat: 80, loyalty: 85, contractExpiry: '12 months', salary: 0.2, notes: ['Underdog babyface'], workrate: 70 },
    { id: 't14', name: 'Mr. Perfect', realName: 'Curt Hennig', role: 'midcard', status: 'pushed', heat: 82, loyalty: 70, contractExpiry: '12 months', salary: 0.5, notes: ['Perfect bump taker'], workrate: 70 },
    { id: 't15', name: 'Rick Martel', realName: 'Richard Vigneault', role: 'midcard', status: 'midcard', heat: 75, loyalty: 80, contractExpiry: '18 months', salary: 0.4, notes: ['The Model'], workrate: 70 },
    { id: 't16', name: 'The Mountie', realName: 'Jacques Rougeau', role: 'midcard', status: 'midcard', heat: 72, loyalty: 90, contractExpiry: '24 months', salary: 0.3, notes: ['Always gets his man'], workrate: 70 },
    { id: 't17', name: 'Irwin R. Schyster', realName: 'Mike Rotunda', role: 'midcard', status: 'midcard', heat: 80, loyalty: 85, contractExpiry: '24 months', salary: 0.4, notes: ['Tax man'], workrate: 70 },
    { id: 't18', name: 'Marty Jannetty', realName: 'Fredrick Jannetty', role: 'midcard', status: 'midcard', heat: 78, loyalty: 60, contractExpiry: '12 months', salary: 0.3, notes: ['Former Rocker'], workrate: 70 },
    { id: 't19', name: 'Hakushi', realName: 'Kensuke Shinzaki', role: 'midcard', status: 'pushed', heat: 70, loyalty: 80, contractExpiry: '12 months', salary: 0.3, notes: ['Agile import'], workrate: 70 },
  ],
  feuds: [
    { id: 'f1', talentA: 'Bret Hart', talentB: 'Yokozuna', heat: 'warm', weeks: 2, payoffScheduled: 'WrestleMania IX', notes: ['David vs Goliath story'] }
  ],
  upcomingPPV: {
    id: 'rumble93',
    name: 'Royal Rumble 1993',
    date: 'January 24, 1993',
    card: ['Bret Hart vs Razor Ramon - WWF Title', '30-Man Royal Rumble Match']
  },
  tvDeals: [
    { network: 'USA Network', show: 'Monday Night RAW', ratingTarget: 2.8, currentRating: 2.4, dealExpiry: '24 months', annualValue: 8 }
  ],
  wcwThreatLevel: 45,
  senateHeat: 85,
  lockerRoomMorale: 60,
  bookingSheet: [
    { id: 'b1', type: 'match', description: 'Shawn Michaels defends IC Title against Marty Jannetty.' },
    { id: 'b2', type: 'angle', description: 'Doink the Clown plays a prank on Crush.' },
    { id: 'b3', type: 'appearance', description: 'Lex Luger debuts as The Narcissist.' }
  ],
  currentSceneTitle: 'Titan Towers Boardroom',
  choices: [
    { id: 'c1', label: 'Push the smaller technical guys as the "New Generation"', risk: 'safe', category: 'creative', hint: 'Helps distance from the steroid era, but ratings might be soft.' },
    { id: 'c2', label: 'Bring in cartoonish gimmicks to appeal to kids', risk: 'bold', category: 'creative', hint: 'Alienates older fans and the locker room, but could sell merch.' },
    { id: 'c3', label: 'Deny all steroid allegations publicly and aggressively push huge guys anyway', risk: 'scorched-earth', category: 'pr', hint: 'Massive legal risk. Senate Heat will explode.' }
  ],
  gameOver: false,
  narrative: 'The federal government is breathing down your neck. The steroid trials have tarnished the brand, and the golden goose has flown the coop. RAW is premiering, and you need a new direction fast.',
  speakerLines: [
    { character: 'Linda McMahon', line: 'Vince, the legal fees are astronomical. We need to pivot the brand, immediately.' },
    { character: 'Bret Hart', line: 'I can carry this company, Vince. Just give me the ball and get rid of the clowns.' }
  ],
  historicalRatings: [2.2, 2.3, 2.4, 2.4, 2.3, 2.4],
  historicalNitroRatings: [2.5, 2.6, 2.6, 2.5, 2.7, 2.8]
}

export const RUTHLESS_AGGRESSION_INITIAL_STATE: Omit<GameState, 'sessionId'> = {
  eraId: 'ruthless-aggression',
  turn: 0,
  date: 'March 2002',
  companyName: 'WWE',
  cashReserves: 25.0,
  weeklyRating: 4.5,
  ppvBuyrate: 450,
  rosterSize: 65,
  talent: [
    { id: 't1', name: 'Triple H', realName: 'Paul Levesque', role: 'champion', currentTitle: 'Undisputed Championship', status: 'pushed', heat: 90, loyalty: 95, contractExpiry: '36 months', salary: 1.5, notes: ['Returning from quad injury', 'Locker room leader'], workrate: 70 },
    { id: 't2', name: 'Undertaker', realName: 'Mark Calaway', role: 'main-eventer', status: 'pushed', heat: 88, loyalty: 95, contractExpiry: '24 months', salary: 1.2, notes: ['Biker gimmick (Big Evil)'], workrate: 70 },
    { id: 't3', name: 'Kurt Angle', realName: 'Kurt Angle', role: 'main-eventer', status: 'pushed', heat: 92, loyalty: 90, contractExpiry: '36 months', salary: 1.0, notes: ['In-ring machine'], workrate: 70 },
    { id: 't4', name: 'Brock Lesnar', realName: 'Brock Lesnar', role: 'midcard', status: 'pushed', heat: 60, loyalty: 70, contractExpiry: '36 months', salary: 0.5, notes: ['The Next Big Thing', 'OVW call-up', 'Needs a mouthpiece'], workrate: 70 },
    { id: 't5', name: 'Hulk Hogan', realName: 'Terry Bollea', role: 'main-eventer', status: 'pushed', heat: 95, loyalty: 60, contractExpiry: '12 months', salary: 2.0, notes: ['nWo leader', 'Massive nostalgia pop'], workrate: 70 },
    { id: 't6', name: 'The Rock', realName: 'Dwayne Johnson', role: 'main-eventer', status: 'midcard', heat: 95, loyalty: 80, contractExpiry: '6 months', salary: 1.5, notes: ['Hollywood bound', 'Part time'], workrate: 70 },
    { id: 't7', name: 'Stone Cold Steve Austin', realName: 'Steve Williams', role: 'main-eventer', status: 'unhappy', heat: 90, loyalty: 50, contractExpiry: '12 months', salary: 1.8, notes: ['Frustrated with creative', 'Burned out'], workrate: 70 },
    { id: 't8', name: 'Chris Jericho', realName: 'Chris Irvine', role: 'main-eventer', status: 'midcard', heat: 85, loyalty: 85, contractExpiry: '24 months', salary: 0.8, notes: ['First Undisputed Champion'], workrate: 70 },
    { id: 't9', name: 'Edge', realName: 'Adam Copeland', role: 'midcard', status: 'pushed', heat: 82, loyalty: 95, contractExpiry: '36 months', salary: 0.5, notes: ['Breakout singles star'], workrate: 70 },
    { id: 't10', name: 'Eddie Guerrero', realName: 'Eduardo Gory Guerrero', role: 'midcard', status: 'pushed', heat: 80, loyalty: 85, contractExpiry: '24 months', salary: 0.6, notes: ['Lie, Cheat, Steal'], workrate: 70 },
    { id: 't11', name: 'Rob Van Dam', realName: 'Robert Szatkowski', role: 'midcard', status: 'pushed', heat: 88, loyalty: 80, contractExpiry: '18 months', salary: 0.6, notes: ['Incredibly over with fans'], workrate: 70 },
    { id: 't12', name: 'Booker T', realName: 'Robert Booker Tio Huffman', role: 'midcard', status: 'midcard', heat: 82, loyalty: 90, contractExpiry: '24 months', salary: 0.7, notes: ['Former WCW Champion'], workrate: 70 },
    { id: 't13', name: 'John Cena', realName: 'John Cena', role: 'enhancement', status: 'buried', heat: 40, loyalty: 95, contractExpiry: '36 months', salary: 0.2, notes: ['Ruthless Aggression rookie'], workrate: 70 },
    { id: 't14', name: 'Randy Orton', realName: 'Randal Orton', role: 'enhancement', status: 'pushed', heat: 45, loyalty: 90, contractExpiry: '36 months', salary: 0.2, notes: ['Blue chipper'], workrate: 70 },
    { id: 't15', name: 'Ric Flair', realName: 'Richard Fliehr', role: 'manager', status: 'pushed', heat: 85, loyalty: 80, contractExpiry: '12 months', salary: 0.8, notes: ['Co-owner storyline'], workrate: 70 },
    { id: 't16', name: 'Rey Mysterio', realName: 'Óscar Gutiérrez', role: 'midcard', status: 'pushed', heat: 85, loyalty: 90, contractExpiry: '36 months', salary: 0.6, notes: ['Huge merch mover'], workrate: 70 },
    { id: 't17', name: 'Batista', realName: 'Dave Bautista', role: 'enhancement', status: 'pushed', heat: 50, loyalty: 80, contractExpiry: '36 months', salary: 0.3, notes: ['Deacon Batista'], workrate: 70 },
    { id: 't18', name: 'Trish Stratus', realName: 'Trish Stratus', role: 'midcard', status: 'pushed', heat: 85, loyalty: 95, contractExpiry: '24 months', salary: 0.5, notes: ['Women\'s division anchor'], workrate: 70 },
    { id: 't19', name: 'Lita', realName: 'Amy Dumas', role: 'midcard', status: 'pushed', heat: 88, loyalty: 90, contractExpiry: '24 months', salary: 0.5, notes: ['Team Xtreme'], workrate: 70 },
    { id: 't20', name: 'Kane', realName: 'Glenn Jacobs', role: 'main-eventer', status: 'midcard', heat: 80, loyalty: 100, contractExpiry: '36 months', salary: 0.8, notes: ['Masked monster'], workrate: 70 },
    { id: 't21', name: 'Shelton Benjamin', realName: 'Shelton Benjamin', role: 'midcard', status: 'pushed', heat: 65, loyalty: 85, contractExpiry: '36 months', salary: 0.3, notes: ['Team Angle'], workrate: 70 },
    { id: 't22', name: 'Tajiri', realName: 'Yoshihiro Tajiri', role: 'midcard', status: 'midcard', heat: 75, loyalty: 90, contractExpiry: '18 months', salary: 0.4, notes: ['Japanese buzzsaw'], workrate: 70 },
    { id: 't23', name: 'Christian', realName: 'William Reso', role: 'midcard', status: 'pushed', heat: 78, loyalty: 85, contractExpiry: '24 months', salary: 0.5, notes: ['Captain Charisma'], workrate: 70 },
  ],
  feuds: [
    { id: 'f1', talentA: 'Triple H', talentB: 'Undertaker', heat: 'hot', weeks: 2, notes: ['Fighting over the Undisputed belt'] }
  ],
  upcomingPPV: {
    id: 'backlash02',
    name: 'Backlash 2002',
    date: 'April 21, 2002',
    card: ['Triple H vs TBD - Undisputed Title']
  },
  tvDeals: [
    { network: 'Spike TV', show: 'Monday Night RAW', ratingTarget: 4.5, currentRating: 4.5, dealExpiry: '12 months', annualValue: 20 },
    { network: 'UPN', show: 'SmackDown!', ratingTarget: 3.5, currentRating: 3.8, dealExpiry: '24 months', annualValue: 15 }
  ],
  wcwThreatLevel: 0, // WCW is dead
  senateHeat: 15,
  lockerRoomMorale: 80,
  bookingSheet: [
    { id: 'b1', type: 'angle', description: 'Ric Flair and Mr. McMahon argue over who gets to draft first.' },
    { id: 'b2', type: 'promo', description: 'The nWo cuts a promo saying they will take over whichever brand drafts them.' },
    { id: 'b3', type: 'appearance', description: 'Brock Lesnar destroys Spike Dudley in a dark segment.' }
  ],
  currentSceneTitle: 'WWE Boardroom - The Draft',
  choices: [
    { id: 'c1', label: 'Draft the OVW Rookies (Lesnar, Cena, Orton) to SmackDown to build the future', risk: 'safe', category: 'talent', hint: 'Secures the future and keeps morale high, but might lack immediate star power.' },
    { id: 'c2', label: 'Draft established main eventers (Undertaker, Angle) to RAW to pop ratings', risk: 'bold', category: 'talent', hint: 'Pops RAW ratings, but leaves SmackDown starving for star power.' },
    { id: 'c3', label: 'Draft the nWo as a single faction and give them complete control', risk: 'scorched-earth', category: 'creative', hint: 'Massive initial heat, but toxic to the locker room. Politics will explode.' }
  ],
  gameOver: false,
  narrative: 'The Monday Night Wars are over. You bought WCW. But now you have a different problem: the roster is severely bloated and egos are clashing. Tonight, the WWE will split into two distinct brands: RAW and SmackDown. The draft begins now.',
  speakerLines: [
    { character: 'Ric Flair', line: 'Wooo! As co-owner, I get the first pick for RAW, Vince!' },
    { character: 'Jim Ross', line: 'We gotta think about the future here, boss. That boy Lesnar down in OVW is a freak of nature.' }
  ],
  historicalRatings: [4.6, 4.5, 4.4, 4.5, 4.5, 4.5],
  historicalNitroRatings: [0, 0, 0, 0, 0, 0]
}

export const TKO_ERA_INITIAL_STATE: Omit<GameState, 'sessionId'> = {
  eraId: 'tko-era',
  turn: 0,
  date: 'July 2026',
  companyName: 'WWE (TKO Group)',
  cashReserves: 500.0,
  weeklyRating: 2.2,
  ppvBuyrate: 0, // Now measured in Netflix viewership, but we keep the variable
  rosterSize: 120,
  talent: [
    { id: 't1', name: 'Cody Rhodes', realName: 'Cody Runnels', role: 'champion', currentTitle: 'Undisputed WWE Championship', status: 'pushed', heat: 98, loyalty: 95, contractExpiry: '36 months', salary: 3.5, notes: ['Face of the company', 'Still the top draw'], workrate: 70 },
    { id: 't2', name: 'Roman Reigns', realName: 'Leati Joseph Anoaʻi', role: 'main-eventer', status: 'pushed', heat: 95, loyalty: 90, contractExpiry: '24 months', salary: 5.0, notes: ['Original Tribal Chief', 'Part-time schedule'], workrate: 70 },
    { id: 't3', name: 'Seth Rollins', realName: 'Colby Lopez', role: 'main-eventer', status: 'midcard', heat: 88, loyalty: 95, contractExpiry: '24 months', salary: 3.0, notes: ['Workhorse'], workrate: 70 },
    { id: 't4', name: 'Gunther', realName: 'Walter Hahn', role: 'main-eventer', status: 'pushed', heat: 85, loyalty: 80, contractExpiry: '36 months', salary: 1.5, notes: ['Ring General', 'Highest workrate'], workrate: 70 },
    { id: 't5', name: 'CM Punk', realName: 'Phil Brooks', role: 'main-eventer', status: 'pushed', heat: 92, loyalty: 70, contractExpiry: '24 months', salary: 3.0, notes: ['Massive merch mover'], workrate: 70 },
    { id: 't6', name: 'Rhea Ripley', realName: 'Demi Bennett', role: 'champion', currentTitle: 'Women\'s World Championship', status: 'pushed', heat: 90, loyalty: 95, contractExpiry: '36 months', salary: 1.2, notes: ['Top female star'], workrate: 70 },
    { id: 't7', name: 'Randy Orton', realName: 'Randal Orton', role: 'main-eventer', status: 'midcard', heat: 89, loyalty: 95, contractExpiry: '24 months', salary: 3.0, notes: ['Veteran presence', 'Can slot in anywhere'], workrate: 70 },
    { id: 't8', name: 'Sami Zayn', realName: 'Rami Sebei', role: 'midcard', status: 'pushed', heat: 87, loyalty: 90, contractExpiry: '18 months', salary: 1.0, notes: ['Huge underdog babyface connection'], workrate: 70 },
    { id: 't9', name: 'Oba Femi', realName: 'Isaac Odugbesan', role: 'midcard', status: 'pushed', heat: 75, loyalty: 85, contractExpiry: '36 months', salary: 0.4, notes: ['Next big monster heel', 'NXT call-up potential'], workrate: 70 },
    { id: 't10', name: 'Drew McIntyre', realName: 'Andrew Galloway', role: 'main-eventer', status: 'pushed', heat: 90, loyalty: 80, contractExpiry: '24 months', salary: 2.5, notes: ['Troll of the year', 'Highly motivated heel'], workrate: 70 },
    { id: 't11', name: 'LA Knight', realName: 'Shaun Ricker', role: 'midcard', status: 'pushed', heat: 91, loyalty: 85, contractExpiry: '18 months', salary: 0.8, notes: ['Merch juggernaut', 'YEAH'], workrate: 70 },
    { id: 't12', name: 'Brock Lesnar', realName: 'Brock Lesnar', role: 'main-eventer', status: 'pushed', heat: 94, loyalty: 70, contractExpiry: '12 months', salary: 4.0, notes: ['The Beast', 'Part-time attraction'], workrate: 70 },
    { id: 't13', name: 'Dominik Mysterio', realName: 'Dominik Gutiérrez', role: 'midcard', status: 'pushed', heat: 95, loyalty: 90, contractExpiry: '36 months', salary: 0.6, notes: ['Nuclear heat', 'Judgment Day'], workrate: 70 },
    { id: 't14', name: 'Liv Morgan', realName: 'Gionna Daddio', role: 'champion', currentTitle: 'Women\'s World Championship', status: 'pushed', heat: 88, loyalty: 95, contractExpiry: '24 months', salary: 0.7, notes: ['Judgment Day alignment', 'Revenge tour'], workrate: 70 },
    { id: 't15', name: 'Finn Balor', realName: 'Fergal Devitt', role: 'midcard', status: 'pushed', heat: 82, loyalty: 90, contractExpiry: '24 months', salary: 1.2, notes: ['Judgment Day founder'], workrate: 70 },
    { id: 't16', name: 'Damian Priest', realName: 'Luis Martínez', role: 'main-eventer', status: 'pushed', heat: 86, loyalty: 95, contractExpiry: '36 months', salary: 1.1, notes: ['El Campeon', 'Former Judgment Day'], workrate: 70 },
    { id: 't17', name: 'Rey Mysterio', realName: 'Óscar Gutiérrez', role: 'midcard', status: 'midcard', heat: 85, loyalty: 95, contractExpiry: '12 months', salary: 1.5, notes: ['Legend', 'LWO'], workrate: 70 },
    { id: 't18', name: 'The Miz', realName: 'Michael Mizanin', role: 'midcard', status: 'midcard', heat: 75, loyalty: 100, contractExpiry: '24 months', salary: 1.2, notes: ['Safe worker', 'PR asset'], workrate: 70 },
    { id: 't19', name: 'John Cena', realName: 'John Cena', role: 'main-eventer', status: 'pushed', heat: 99, loyalty: 100, contractExpiry: '6 months', salary: 5.0, notes: ['Retirement tour', 'Hollywood star'], workrate: 70 },
    { id: 't20', name: 'Kevin Owens', realName: 'Kevin Steen', role: 'midcard', status: 'midcard', heat: 85, loyalty: 85, contractExpiry: '12 months', salary: 1.5, notes: ['Prize fighter'], workrate: 70 },
    { id: 't21', name: 'Bron Breakker', realName: 'Bronson Rechsteiner', role: 'midcard', status: 'pushed', heat: 80, loyalty: 90, contractExpiry: '36 months', salary: 0.8, notes: ['Next face of company'], workrate: 70 },
    { id: 't22', name: 'Jade Cargill', realName: 'Jade Cargill', role: 'midcard', status: 'pushed', heat: 75, loyalty: 90, contractExpiry: '24 months', salary: 1.0, notes: ['Megastar look'], workrate: 70 },
    { id: 't23', name: 'Bianca Belair', realName: 'Bianca Blair', role: 'main-eventer', status: 'pushed', heat: 90, loyalty: 95, contractExpiry: '36 months', salary: 1.5, notes: ['EST'], workrate: 70 },
    { id: 't24', name: 'Ilja Dragunov', realName: 'Ilya Rukober', role: 'midcard', status: 'pushed', heat: 70, loyalty: 90, contractExpiry: '24 months', salary: 0.5, notes: ['Mad Dragon'], workrate: 70 },
    { id: 't25', name: 'Logan Paul', realName: 'Logan Paul', role: 'midcard', status: 'pushed', heat: 88, loyalty: 80, contractExpiry: '12 months', salary: 2.0, notes: ['Part-time influencer'], workrate: 70 },
    { id: 't26', name: 'Jey Uso', realName: 'Joshua Fatu', role: 'main-eventer', status: 'pushed', heat: 95, loyalty: 90, contractExpiry: '24 months', salary: 1.5, notes: ['YEET'], workrate: 70 },
    { id: 't27', name: 'Bayley', realName: 'Pamela Martinez', role: 'champion', currentTitle: 'WWE Women\'s Championship', status: 'pushed', heat: 85, loyalty: 95, contractExpiry: '24 months', salary: 1.2, notes: ['Role Model'], workrate: 70 },
    { id: 't28', name: 'Chad Gable', realName: 'Charles Betts', role: 'midcard', status: 'pushed', heat: 80, loyalty: 90, contractExpiry: '24 months', salary: 0.6, notes: ['Alpha Academy'], workrate: 70 },
    { id: 't29', name: 'Dragon Lee', realName: 'Dragon Lee', role: 'midcard', status: 'pushed', heat: 75, loyalty: 85, contractExpiry: '36 months', salary: 0.5, notes: ['LWO'], workrate: 70 },
    { id: 't30', name: 'Angel', realName: 'Humberto Garza', role: 'enhancement', status: 'midcard', heat: 65, loyalty: 80, contractExpiry: '12 months', salary: 0.3, notes: ['Legado Del Fantasma'], workrate: 70 },
    { id: 't31', name: 'Humberto', realName: 'Humberto Carrillo', role: 'enhancement', status: 'midcard', heat: 65, loyalty: 80, contractExpiry: '12 months', salary: 0.3, notes: ['Legado Del Fantasma'], workrate: 70 },
    { id: 't32', name: 'Kofi Kingston', realName: 'Kofi Sarkodie-Mensah', role: 'midcard', status: 'midcard', heat: 85, loyalty: 100, contractExpiry: '24 months', salary: 1.0, notes: ['New Day'], workrate: 70 },
    { id: 't33', name: 'Xavier Woods', realName: 'Austin Watson', role: 'midcard', status: 'midcard', heat: 80, loyalty: 100, contractExpiry: '24 months', salary: 0.8, notes: ['New Day'], workrate: 70 },
    { id: 't34', name: 'Jimmy Uso', realName: 'Jonathan Fatu', role: 'midcard', status: 'midcard', heat: 80, loyalty: 90, contractExpiry: '24 months', salary: 1.2, notes: ['Bloodline outcast'], workrate: 70 },
    { id: 't35', name: 'Johnny Gargano', realName: 'John Gargano', role: 'midcard', status: 'pushed', heat: 75, loyalty: 85, contractExpiry: '36 months', salary: 0.6, notes: ['DIY'], workrate: 70 },
    { id: 't36', name: 'Candice LeRae', realName: 'Candice Gargano', role: 'midcard', status: 'midcard', heat: 70, loyalty: 85, contractExpiry: '36 months', salary: 0.4, notes: ['Poison Pixie'], workrate: 70 },
    { id: 't37', name: 'Axiom', realName: 'Carlos Ruiz', role: 'midcard', status: 'pushed', heat: 70, loyalty: 90, contractExpiry: '36 months', salary: 0.3, notes: ['NXT call-up'], workrate: 70 },
    { id: 't38', name: 'Nathan Frazer', realName: 'Benjamin Timms', role: 'midcard', status: 'pushed', heat: 70, loyalty: 90, contractExpiry: '36 months', salary: 0.3, notes: ['NXT call-up'], workrate: 70 },
    { id: 't39', name: 'Ricky Saints', realName: 'Ricky Saints', role: 'midcard', status: 'midcard', heat: 60, loyalty: 80, contractExpiry: '12 months', salary: 0.2, notes: [], workrate: 70 },
    { id: 't40', name: 'Blake Monroe', realName: 'Blake Monroe', role: 'midcard', status: 'midcard', heat: 60, loyalty: 80, contractExpiry: '12 months', salary: 0.2, notes: [], workrate: 70 },
    { id: 't41', name: 'Rusev', realName: 'Miroslav Barnyashev', role: 'midcard', status: 'midcard', heat: 75, loyalty: 70, contractExpiry: '12 months', salary: 0.7, notes: ['Returned from AEW'], workrate: 70 },
    { id: 't42', name: 'Sheamus', realName: 'Stephen Farrelly', role: 'midcard', status: 'pushed', heat: 85, loyalty: 95, contractExpiry: '24 months', salary: 1.5, notes: ['Banger after banger'], workrate: 70 },
    { id: 't43', name: 'Rey Fenix', realName: 'Rey Fenix', role: 'midcard', status: 'pushed', heat: 80, loyalty: 80, contractExpiry: '24 months', salary: 0.8, notes: ['Lucha Bros'], workrate: 70 },
    { id: 't44', name: 'R-Truth', realName: 'Ron Killings', role: 'midcard', status: 'midcard', heat: 85, loyalty: 100, contractExpiry: '12 months', salary: 0.5, notes: ['Comedy gold'], workrate: 70 },
    { id: 't45', name: 'Aleister Black', realName: 'Tom Budgen', role: 'midcard', status: 'pushed', heat: 82, loyalty: 75, contractExpiry: '24 months', salary: 0.9, notes: ['House of Black'], workrate: 70 },
    { id: 't46', name: 'Zelina Vega', realName: 'Thea Trinidad', role: 'midcard', status: 'midcard', heat: 75, loyalty: 85, contractExpiry: '18 months', salary: 0.4, notes: ['LWO manager/wrestler'], workrate: 70 },
    { id: 't47', name: 'Apollo Crews', realName: 'Sesugh Uhaa', role: 'midcard', status: 'midcard', heat: 65, loyalty: 90, contractExpiry: '12 months', salary: 0.5, notes: ['Incredible athlete'], workrate: 70 },
    { id: 't48', name: 'Bronson Reed', realName: 'Jermaine Haley', role: 'midcard', status: 'pushed', heat: 75, loyalty: 85, contractExpiry: '24 months', salary: 0.6, notes: ['Meat'], workrate: 70 },
    { id: 't49', name: 'Ethan Page', realName: 'Julian Micevski', role: 'midcard', status: 'pushed', heat: 75, loyalty: 85, contractExpiry: '24 months', salary: 0.6, notes: ['All Ego'], workrate: 70 },
    { id: 't50', name: 'Grayson Waller', realName: 'Matthew Farrelly', role: 'midcard', status: 'pushed', heat: 80, loyalty: 90, contractExpiry: '24 months', salary: 0.5, notes: ['The Grayson Waller Effect'], workrate: 70 },
    { id: 't51', name: 'Jacob Fatu', realName: 'Jacob Fatu', role: 'midcard', status: 'pushed', heat: 85, loyalty: 90, contractExpiry: '36 months', salary: 0.7, notes: ['Samoan Werewolf'], workrate: 70 },
    { id: 't52', name: 'Charlotte Flair', realName: 'Ashley Fliehr', role: 'main-eventer', status: 'pushed', heat: 90, loyalty: 95, contractExpiry: '36 months', salary: 1.5, notes: ['The Queen'], workrate: 70 },
    { id: 't53', name: 'Montez Ford', realName: 'Kenneth Crawford', role: 'midcard', status: 'pushed', heat: 85, loyalty: 90, contractExpiry: '24 months', salary: 0.8, notes: ['Street Profits'], workrate: 70 },
    { id: 't54', name: 'Angelo Dawkins', realName: 'Gary Gordon', role: 'midcard', status: 'pushed', heat: 80, loyalty: 90, contractExpiry: '24 months', salary: 0.7, notes: ['Street Profits'], workrate: 70 },
    { id: 't55', name: 'Austin Theory', realName: 'Austin White', role: 'midcard', status: 'pushed', heat: 82, loyalty: 85, contractExpiry: '36 months', salary: 0.9, notes: ['A-Town Down Under'], workrate: 70 },
    { id: 't56', name: 'Jevon Evans', realName: 'Jevon Evans', role: 'enhancement', status: 'midcard', heat: 65, loyalty: 95, contractExpiry: '36 months', salary: 0.3, notes: ['NXT prospect', 'Bouncy'], workrate: 70 },
    { id: 't57', name: 'Becky Lynch', realName: 'Rebecca Quin', role: 'main-eventer', status: 'pushed', heat: 95, loyalty: 90, contractExpiry: '12 months', salary: 2.0, notes: ['The Man'], workrate: 70 },
    { id: 't58', name: 'Iyo Sky', realName: 'Masami Odate', role: 'main-eventer', status: 'pushed', heat: 85, loyalty: 85, contractExpiry: '24 months', salary: 1.0, notes: ['Damage CTRL', 'Genius of the Sky'], workrate: 70 },
    { id: 't59', name: 'Kairi Sane', realName: 'Kaori Housako', role: 'midcard', status: 'midcard', heat: 75, loyalty: 80, contractExpiry: '12 months', salary: 0.7, notes: ['Damage CTRL', 'Insane Elbow'], workrate: 70 },
    { id: 't60', name: 'Ivar', realName: 'Todd Smith', role: 'midcard', status: 'pushed', heat: 78, loyalty: 85, contractExpiry: '24 months', salary: 0.6, notes: ['War Raiders', 'Agile big man'], workrate: 70 },
    { id: 't61', name: 'Erik', realName: 'Raymond Rowe', role: 'midcard', status: 'midcard', heat: 70, loyalty: 85, contractExpiry: '24 months', salary: 0.5, notes: ['War Raiders'], workrate: 70 },
    { id: 't62', name: 'Matt Cardona', realName: 'Matthew Cardona', role: 'midcard', status: 'pushed', heat: 85, loyalty: 80, contractExpiry: '12 months', salary: 0.8, notes: ['Indie God', 'Former Zack Ryder'], workrate: 70 },
  ],
  feuds: [
    { id: 'f1', talentA: 'Cody Rhodes', talentB: 'Roman Reigns', heat: 'nuclear', weeks: 52, payoffScheduled: 'SummerSlam', notes: ['Bloodline rules'] },
    { id: 'f2', talentA: 'CM Punk', talentB: 'Seth Rollins', heat: 'hot', weeks: 10, notes: ['Long-awaited clash'] },
    { id: 'f3', talentA: 'Rhea Ripley', talentB: 'Liv Morgan', heat: 'nuclear', weeks: 8, payoffScheduled: 'SummerSlam', notes: ['Dominik on a forklift match'] }
  ],
  upcomingPPV: {
    id: 'summerslam26',
    name: 'SummerSlam 2026',
    date: 'August 1, 2026',
    card: ['Cody Rhodes vs Roman Reigns']
  },
  tvDeals: [
    { network: 'Netflix', show: 'Monday Night RAW', ratingTarget: 2.5, currentRating: 2.8, dealExpiry: '9 years', annualValue: 500 },
    { network: 'USA Network', show: 'SmackDown', ratingTarget: 1.8, currentRating: 2.0, dealExpiry: '3 years', annualValue: 287 }
  ],
  wcwThreatLevel: 10, // AEW is a minor threat
  senateHeat: 0,
  lockerRoomMorale: 95,
  bookingSheet: [
    { id: 'b1', type: 'promo', description: 'Cody Rhodes addresses the live Netflix audience.' },
    { id: 'b2', type: 'angle', description: 'The Bloodline attacks Jimmy Uso backstage.' },
    { id: 'b3', type: 'match', description: 'Gunther defeats a local competitor in 3 minutes.' }
  ],
  currentSceneTitle: 'TKO Executive Suite',
  choices: [
    { id: 'c1', label: 'Stay the course with the "Paul Levesque Era" focus on long-term storytelling.', risk: 'safe', category: 'creative', hint: 'Morale and fan sentiment remain high, but TKO board might want faster growth.' },
    { id: 'c2', label: 'Aggressively push international Premium Live Events to secure massive site fees.', risk: 'bold', category: 'financial', hint: 'Huge boost to cash reserves, but exhausts the roster with travel.' },
    { id: 'c3', label: 'Bring Vince McMahon back in a "creative consultant" role to shock the industry.', risk: 'scorched-earth', category: 'pr', hint: 'Massive PR disaster. Netflix deal in jeopardy. Morale drops to zero.' }
  ],
  gameOver: false,
  narrative: 'It is the summer of 2026. The historic 10-year Netflix deal is in full swing, completely changing the landscape of wrestling media. WWE is hotter than it has been in two decades. But Vince McMahon is gone, ousted from the company he built. WWE is now part of TKO Group Holdings, alongside the UFC. You are Triple H, answering to Ari Emanuel and the board. The pressure for record profits has never been higher.',
  speakerLines: [
    { character: 'Ari Emanuel', line: 'Paul, the numbers are great. But Netflix expects magic every Monday night, and we need to squeeze every cent out of these international site fees.' },
    { character: 'Nick Khan', line: 'The streaming environment is shifting. We have to keep the product bulletproof.' }
  ],
  historicalRatings: [1.7, 1.8, 1.9, 1.8, 2.0, 2.2],
  historicalNitroRatings: [0.8, 0.7, 0.8, 0.7, 0.8, 0.8] // Representing AEW Dynamite
}
