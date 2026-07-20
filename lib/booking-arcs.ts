import { Era } from '@/types/game'

const ERA_ARCS: Record<Era, string[]> = {
  'rock-n-wrestling': [
    "The Steroid Whistleblower: A midcarder threatens to go to the press about locker room 'enhancements'. Choices: Bribe him, Bury him on TV, or Fire him.",
    "The Pop Star Crossover: MTV wants to put a massive pop star in the main event. Choices: Allow it, Refuse, or Have a wrestler shoot on them.",
    "The Rival Promoter's Bribe: A rival territory promoter offers a truce if you loan them your champion. Choices: Agree, Double-cross them, or Refuse.",
    "The Unionization Attempt: Jesse Ventura tries to unionize the locker room. Choices: Threaten him, Ignore him, or Concede to demands.",
    "The Montreal Precursor: The champion refuses to drop the belt in his hometown. Choices: Change the finish, Strip him of the belt, or Shoot finish in the ring.",
    "The Movie Star Dilemma: Your top star gets a Hollywood offer and wants time off. Choices: Let him go, Sue him, or Sabotage his movie deal.",
    "The Ring Boy Scandal: Rumors circulate about backstage misconduct. Choices: Launch an internal investigation, Cover it up, or Fire the accused.",
    "The Merch Monopolization: A top star demands a 50% cut of all t-shirt sales. Choices: Pay up, Bury him, or Replace his merch with a knockoff."
  ],
  'new-generation': [
    "The Kliq's Power Play: The Kliq demands you bury a rising star. Choices: Appease them, Defy them, or Fire the leader.",
    "The ECW Invasion: A gritty Philadelphia promotion starts stealing your hardcore fans. Choices: Fund them secretly, Steal their talent, or Ignore them.",
    "The Defection Rumor: WCW offers your top champion a guaranteed contract mid-reign. Choices: Match the offer, Call their bluff, or Put the belt on someone else.",
    "The Gimmick Rejection: The crowd rejects a heavily invested cartoon gimmick. Choices: Double down, Repackage him as a heel, or Release him.",
    "The Drug Testing Revolt: Talent refuses to pee in a cup during the steroid trials. Choices: Fine them, Cancel the policy, or Suspend them.",
    "The Fake Diesel/Razor Gamble: You own the trademarks, but the talent left. Choices: Cast fake versions, Move on, or Bury the characters on TV.",
    "The Olympian's Demands: A gold medalist wants a massive push but lacks charisma. Choices: Push him anyway, Turn him heel, or Make him earn it.",
    "The Monday Night Pre-Emption: The network moves you to a terrible timeslot for a dog show. Choices: Protest publicly, Accept it, or Produce a raunchier show."
  ],
  'attitude-era': [
    "The Sponsor Boycott: A raunchy segment causes a major sponsor to pull out. Choices: Apologize, Double down and insult the sponsor, or Find a sleazier sponsor.",
    "The Stunt Gone Wrong: A wrestler takes a massive fall and is legitimately injured. Choices: Stop the match, Break kayfabe to get heat, or Blame the opponent.",
    "The Broadcaster Walkout: Your lead announcer quits because the product is too offensive. Choices: Beg him to stay, Hire a shock jock, or Put yourself on commentary.",
    "The Celebrated Beer Bash: A beer sponsor wants a massive in-ring integration. Choices: Yes, No, or Have a sober wrestler ruin it.",
    "The Screwjob Fallout: Half the locker room threatens to walk out after Montreal. Choices: Hold a town hall meeting, Dare them to leave, or Hand out bonuses.",
    "The Extreme Escalation: Talent are taking too many chair shots to the head. Choices: Ban chair shots, Encourage it, or Only allow them for main events.",
    "The Celebrity Boxer: A disgraced boxer wants to referee a main event. Choices: Pay him $3M, Have a wrestler knock him out, or Cancel the deal.",
    "The Network Ultimatum: The network demands a 5.0 rating this week or they cancel you. Choices: Hotshot a title match, Book a live sex celebration, or Beg WCW for a crossover."
  ],
  'ruthless-aggression': [
    "The Brand Draft Mutiny: SmackDown superstars refuse to go to RAW. Choices: Force them, Cancel the draft, or Fire the ringleaders.",
    "The MMA Threat: A rising MMA promotion starts pulling your younger demographic. Choices: Create a fake MMA gimmick, Ignore them, or Buy them out.",
    "The Wellness Policy: A beloved main eventer fails a drug test just before WrestleMania. Choices: Suspend him, Cover it up, or Ignore the policy.",
    "The ECW Revival: Fans hijack shows chanting for ECW. Choices: Run a tribute show, Insult the ECW fans, or Bring back the brand full-time.",
    "The Reality Show Disaster: Your new WWE Search reality show produces terrible wrestlers. Choices: Cancel the show, Put them on TV anyway, or Send them to development.",
    "The Online Leaks: A dirt sheet writer leaks your entire WrestleMania script. Choices: Rewrite the whole show, Ignore it, or Sue the dirt sheet.",
    "The Plane Ride From Hell: Talent gets wildly out of control on an international flight. Choices: Fire the culprits, Pay off the flight crew, or Ground the roster.",
    "The Invincible Champion: The champion refuses to lose to anyone under 250 lbs. Choices: Accommodate him, Strip him, or Send a shooter to teach him a lesson."
  ],
  'tko-era': [
    "The Netflix Outage: The livestream crashes during the main event. Choices: Restart the match, Ignore it, or Blame the talent.",
    "The Saudi Prince's Demand: The Prince wants a deceased wrestler to appear on the show. Choices: Use a hologram, Say no, or Hire a lookalike.",
    "The Algorithm Booking: The board demands you book based on TikTok engagement data. Choices: Obey the algorithm, Fight the board, or Manipulate the data.",
    "The UFC Crossover: An MMA fighter refuses to follow the script in a wrestling match. Choices: Cut the feed, Let them shoot, or Have the locker room jump him.",
    "The Influencer Invasion: A YouTuber with 50M subs wants to win the World Title. Choices: Give it to him, Refuse, or Make him earn it.",
    "The Anti-Trust Lawsuit: The government investigates TKO for monopolistic practices. Choices: Settle out of court, Fight it, or Bribe the senators.",
    "The Legacy Revolt: The old guard threatens a walkout over the content farm direction. Choices: Fire the legends, Compromise, or Replace them with AI voices.",
    "The Activist Investor: A billionaire buys 10% of TKO and demands you are fired. Choices: Buy them out, Launch a PR smear campaign, or Poison pill defense."
  ]
}

export function getRandomEraArcs(eraId: Era, count: number = 2): string {
  const arcs = ERA_ARCS[eraId] || []
  if (arcs.length === 0) return ""
  
  const shuffled = [...arcs].sort(() => 0.5 - Math.random())
  const selected = shuffled.slice(0, count)
  
  return `
RANDOMIZED STORY ARCS FOR THIS TURN (CRITICAL):
The following story arcs are currently active or developing behind the scenes. You MUST use one or more of these hooks as the basis for the pre-booking incident or general narrative flavor this week:
- ${selected.join('\n- ')}
`
}
