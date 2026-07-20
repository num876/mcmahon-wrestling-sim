'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Trophy, User, Users } from 'lucide-react'
import { CAWManager } from '@/components/CAWManager'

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
  const router = useRouter()
  const [showCAWs, setShowCAWs] = useState(false)

  const handleStartBooking = (eraId: string) => {
    // eslint-disable-next-line react-hooks/purity
    const sessionId = `booking-${eraId}-${Date.now()}`
    router.push(`/office/${sessionId}`)
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-10 md:p-8 relative overflow-hidden mesh-bg">
      
      <div className="z-10 text-center mb-8 md:mb-16 relative">
        <h1 className="font-bebas text-6xl sm:text-7xl md:text-9xl tracking-widest text-primary-text mb-2 text-glow">MCMAHON</h1>
        <p className="text-secondary-text tracking-widest uppercase text-xs md:text-base font-bold">A Narrative Business Simulation</p>
      </div>

      {/* Career Mode Banner */}
      <div className="z-10 w-full max-w-7xl mb-6 md:mb-10">
        <div className="bg-glass border border-accent/40 rounded-lg p-5 md:p-8 flex flex-col gap-5 hover:border-accent/70 transition-all group">
          <div className="flex items-start gap-4">
            <User className="w-10 h-10 md:w-16 md:h-16 text-accent opacity-80 shrink-0 mt-1" />
            <div>
              <h2 className="font-bebas text-3xl md:text-4xl text-primary-text tracking-wider text-glow">Career Mode</h2>
              <p className="text-secondary-text font-serif italic text-sm leading-relaxed mt-1">
                &quot;Create your wrestler. Claw your way from dark match nobody to main-eventing WrestleMania.&quot;
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="text-[9px] uppercase tracking-widest bg-background border border-border px-2 py-0.5 rounded text-secondary-text">TKO Era 2026</span>
                <span className="text-[9px] uppercase tracking-widest bg-background border border-border px-2 py-0.5 rounded text-secondary-text">Custom Character</span>
                <span className="text-[9px] uppercase tracking-widest bg-background border border-border px-2 py-0.5 rounded text-secondary-text">Mid-Match Choices</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/career/create"
              className="flex-1 py-4 bg-accent hover:bg-accent/90 text-white font-bebas text-2xl rounded transition-colors shadow-[0_0_20px_rgba(201,39,45,0.3)] text-center touch-target"
            >
              CREATE WRESTLER
            </Link>
            <Link
              href="/career/load"
              className="flex-1 py-4 border border-accent text-accent hover:bg-accent/10 font-bebas text-xl rounded transition-colors text-center touch-target flex items-center justify-center"
            >
              CONTINUE CAREER
            </Link>
          </div>
        </div>
      </div>

      <div className="z-10 text-center mb-5 flex flex-col items-center justify-center gap-3">
        <div className="flex items-center gap-4">
          <div className="h-px w-12 md:w-16 bg-border"></div>
          <p className="text-secondary-text tracking-widest uppercase text-[10px] font-bold">OR RUN THE COMPANY</p>
          <div className="h-px w-12 md:w-16 bg-border"></div>
        </div>
        <Link
          href="/office/load"
          className="px-6 py-3 border border-gold/50 text-gold hover:bg-gold/10 font-bebas text-lg rounded transition-colors text-center shadow-[0_0_10px_rgba(212,160,23,0.1)] touch-target"
        >
          CONTINUE BOOKING CAREER
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 z-10 w-full max-w-7xl">
        {ERAS.map((era) => (
          <div key={era.id} className="bg-glass border border-border p-5 md:p-8 rounded-md flex flex-col transition-all hover:border-gold/50 hover:shadow-[0_0_30px_rgba(212,160,23,0.1)] group">
            <div className="flex items-center gap-3 mb-3 md:flex-col md:items-center md:text-center">
              <Trophy className="w-8 h-8 md:w-16 md:h-16 text-gold opacity-80 group-hover:opacity-100 shrink-0" />
              <h2 className="font-bebas text-2xl md:text-4xl text-primary-text text-glow-gold md:mt-4 md:mb-2">{era.title}</h2>
            </div>
            
            <p className="text-secondary-text font-serif italic mb-4 flex-1 text-sm leading-relaxed">
              &quot;{era.description}&quot;
            </p>
            
            <div className="w-full bg-background border border-border/50 py-2 px-3 rounded text-[10px] uppercase tracking-wider text-secondary-text mb-4">
              Risk: <span className="font-bold text-primary-text">{era.risk}</span>
            </div>
            
            <button 
              onClick={() => handleStartBooking(era.id)}
              className="w-full bg-accent hover:bg-accent/90 text-primary-text font-bebas text-xl md:text-2xl py-3 rounded transition-colors touch-target"
            >
              BOOK IT
            </button>
          </div>
        ))}
      </div>

      <div className="z-10 mt-8 mb-4">
        <button 
          onClick={() => setShowCAWs(true)}
          className="flex items-center gap-2 border border-gold/50 text-gold px-6 py-3 hover:bg-gold/10 transition-colors rounded-full uppercase tracking-widest text-xs font-bold touch-target"
        >
          <Users size={16} /> Manage Fantasy Draft (CAWs)
        </button>
      </div>

      {showCAWs && <CAWManager onClose={() => setShowCAWs(false)} />}
    </main>
  )
}

