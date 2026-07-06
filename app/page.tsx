import Link from 'next/link'
import { Trophy, User } from 'lucide-react'

const ERAS = [
  {
    id: 'rock-n-wrestling',
    title: "Rock 'n' Wrestling (1984)",
    description: "You just signed Hulk Hogan. WrestleMania doesn't exist yet. Make it.",
    risk: "High — company can go bankrupt"
  },
  {
    id: 'new-generation',
    title: "New Generation (1993)",
    description: "The steroid trial is over. Bret Hart has the belt. WCW is circling.",
    risk: "Medium — company is stable but bleeding"
  },
  {
    id: 'attitude-era',
    title: "Attitude Era (1997)",
    description: "Bischoff is 83 weeks ahead. Austin just turned the place upside down. Now what?",
    risk: "Medium — company is hot but fragile"
  },
  {
    id: 'ruthless-aggression',
    title: "Ruthless Aggression (2002)",
    description: "WCW is dead. The roster is bloated. It's time to split the brand into RAW and SmackDown. Tonight is the Draft.",
    risk: "Low — WCW is gone, but internal politics will destroy you"
  },
  {
    id: 'tko-era',
    title: "The TKO Era (2026)",
    description: "Vince is gone. WWE and UFC have merged. You answer to Ari Emanuel now. The Bloodline rules SmackDown, and Cody Rhodes is the face of RAW.",
    risk: "Low — Profits are record-high, but corporate expectations are ruthless"
  }
]

export default function EraSelect() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-surface),_var(--color-background))] opacity-50"></div>
      
      <div className="z-10 text-center mb-16">
        <h1 className="font-bebas text-7xl md:text-9xl tracking-widest text-primary-text drop-shadow-lg mb-2">MCMAHON</h1>
        <p className="text-secondary-text tracking-widest uppercase text-sm md:text-base font-bold">A Narrative Business Simulation</p>
      </div>

      {/* Career Mode Banner */}
      <div className="z-10 w-full max-w-7xl mb-10">
        <div className="bg-gradient-to-r from-accent/20 via-surface to-accent/20 border border-accent/40 rounded-lg p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-accent/70 hover:shadow-[0_0_40px_rgba(201,39,45,0.15)] transition-all group">
          <div className="flex items-center gap-6">
            <User className="w-16 h-16 text-accent opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
            <div>
              <h2 className="font-bebas text-4xl text-primary-text tracking-wider">Career Mode</h2>
              <p className="text-secondary-text font-serif italic max-w-lg">
                &quot;Create your wrestler. Claw your way from dark match nobody to main-eventing WrestleMania — all while navigating backstage politics, faction wars, and the TKO corporate machine.&quot;
              </p>
              <div className="mt-2 flex gap-3">
                <span className="text-[9px] uppercase tracking-widest bg-background border border-border px-2 py-0.5 rounded text-secondary-text">TKO Era 2026</span>
                <span className="text-[9px] uppercase tracking-widest bg-background border border-border px-2 py-0.5 rounded text-secondary-text">Custom Character</span>
                <span className="text-[9px] uppercase tracking-widest bg-background border border-border px-2 py-0.5 rounded text-secondary-text">Mid-Match Choices</span>
              </div>
            </div>
          </div>
          <Link
            href="/career/create"
            className="px-8 py-4 bg-accent hover:bg-accent/90 text-white font-bebas text-2xl rounded transition-colors whitespace-nowrap shadow-[0_0_20px_rgba(201,39,45,0.3)]"
          >
            CREATE WRESTLER
          </Link>
        </div>
      </div>

      {/* Booking Mode Header */}
      <div className="z-10 text-center mb-6">
        <p className="text-secondary-text tracking-widest uppercase text-[10px] font-bold">— or run the company —</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 z-10 w-full max-w-7xl">
        {ERAS.map((era) => (
          <div key={era.id} className="bg-surface border border-border p-8 rounded-md flex flex-col items-center text-center transition-all hover:border-gold/50 hover:shadow-[0_0_30px_rgba(212,160,23,0.1)] group">
            <Trophy className="w-16 h-16 text-gold mb-6 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
            
            <h2 className="font-bebas text-4xl text-primary-text mb-4">{era.title}</h2>
            
            <p className="text-secondary-text font-serif italic mb-8 flex-1">
              &quot;{era.description}&quot;
            </p>
            
            <div className="w-full bg-background border border-border/50 py-2 px-4 rounded text-[10px] uppercase tracking-wider text-secondary-text mb-6">
              Risk: <span className="font-bold text-primary-text">{era.risk}</span>
            </div>
            
            <Link 
              href={`/office/${era.id}`}
              className="w-full bg-accent hover:bg-accent/90 text-primary-text font-bebas text-2xl py-3 rounded transition-colors"
            >
              BOOK IT
            </Link>
          </div>
        ))}
      </div>
    </main>
  )
}

