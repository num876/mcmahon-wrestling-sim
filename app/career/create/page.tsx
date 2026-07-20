'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  CareerOrigin, BackgroundTrait, WrestlingStyle, CareerAlignment 
} from '@/types/career'
import { Era } from '@/types/game'
import { createInitialCareerState } from '@/lib/career-state'
import { 
  User, Dumbbell, Mic, Shield, Sparkles, Star, 
  ChevronRight, Swords, Flame, Zap, Crown, Clock 
} from 'lucide-react'

const ERAS: { id: Era; label: string; description: string; }[] = [
  { id: 'rock-n-wrestling', label: '1984: The Golden Era', description: 'Hulkamania is running wild. The cartoon era of wrestling.' },
  { id: 'new-generation', label: '1995: The New Generation', description: 'The steroid trial is over. Smaller, athletic workers are taking over.' },
  { id: 'attitude-era', label: '1997: The Attitude Era', description: 'The Monday Night War. Blood, violence, and TV-14 chaos.' },
  { id: 'ruthless-aggression', label: '2002: Ruthless Aggression', description: 'The brand split. Unforgiving match types and incredible in-ring action.' },
  { id: 'tko-era', label: '2026: The Corporate Era', description: 'The modern era. Stadiums, social media, and corporate sponsorships.' }
]

const ORIGINS: { id: CareerOrigin; label: string; description: string; icon: React.ReactNode }[] = [
  { id: 'performance-center', label: 'Performance Center Graduate', description: 'Trained by WWE from scratch. Management trusts you, but you have no indie cred.', icon: <Shield size={24} /> },
  { id: 'indie-veteran', label: 'Indie Circuit Veteran', description: 'ROH, PWG, GCW. You have workrate and smark credibility, but management is skeptical.', icon: <Swords size={24} /> },
  { id: 'international-import', label: 'International Import', description: 'NJPW, CMLL, or Stardom. World-class worker, but the language and culture barrier is real.', icon: <Star size={24} /> },
  { id: 'second-generation', label: 'Second-Generation Legacy', description: 'Your father was a star. Doors open easier, but the "nepotism" whispers never stop.', icon: <Crown size={24} /> },
  { id: 'celebrity-crossover', label: 'Celebrity Crossover', description: 'MMA, football, or social media fame. Huge following, but the locker room doesn\'t respect you. Yet.', icon: <Sparkles size={24} /> },
  { id: 'nxt-champion', label: 'NXT Champion', description: 'Called up with hype and a title reign behind you. Expectations are sky-high.', icon: <Flame size={24} /> }
]

const BACKGROUNDS: { id: BackgroundTrait; label: string; description: string; bonus: string }[] = [
  { id: 'natural-promo', label: 'Natural Promo', description: 'You can talk the house into selling out.', bonus: '+20 Charisma, -10 Workrate' },
  { id: 'ring-technician', label: 'Ring Technician', description: 'You can wrestle a broom to a 4-star match.', bonus: '+20 Workrate, -10 Charisma' },
  { id: 'look-first-monster', label: 'Look-First Monster', description: 'You\'re 6\'5 and 280. Vince would have loved you.', bonus: '+15 Stamina, +10 Heat, -5 Workrate' },
  { id: 'crowd-connector', label: 'Crowd Connector', description: 'Something about you just makes people cheer.', bonus: '+20 Fan Connection, +10 Heat' },
  { id: 'locker-room-leader', label: 'Locker Room Leader', description: 'Everyone respects you backstage. That matters more than you think.', bonus: '+15 Politics, +10 Loyalty' }
]

const STYLES: { id: WrestlingStyle; label: string; icon: React.ReactNode }[] = [
  { id: 'strong-style', label: 'Strong Style / Striker', icon: <Swords size={18} /> },
  { id: 'high-flyer', label: 'High Flyer / Lucha', icon: <Zap size={18} /> },
  { id: 'technical', label: 'Technical / Submission', icon: <Shield size={18} /> },
  { id: 'powerhouse', label: 'Powerhouse / Hoss', icon: <Dumbbell size={18} /> },
  { id: 'hardcore', label: 'Hardcore / Deathmatch', icon: <Flame size={18} /> },
  { id: 'showman', label: 'Showman / Entertainment', icon: <Mic size={18} /> }
]

export default function CharacterCreate() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [era, setEra] = useState<Era | null>(null)
  const [ringName, setRingName] = useState('')
  const [realName, setRealName] = useState('')
  const [origin, setOrigin] = useState<CareerOrigin | null>(null)
  const [background, setBackground] = useState<BackgroundTrait | null>(null)
  const [styles, setStyles] = useState<WrestlingStyle[]>([])
  const [alignment, setAlignment] = useState<CareerAlignment>('face')

  const toggleStyle = (s: WrestlingStyle) => {
    if (styles.includes(s)) {
      setStyles(styles.filter(x => x !== s))
    } else if (styles.length < 2) {
      setStyles([...styles, s])
    }
  }

  const canProceed = () => {
    switch (step) {
      case 0: return era !== null
      case 1: return ringName.trim().length > 0 && realName.trim().length > 0
      case 2: return origin !== null
      case 3: return background !== null
      case 4: return styles.length === 2
      case 5: return true
      default: return false
    }
  }

  const handleStart = () => {
    if (!origin || !background || !era) return
    
    const sessionId = `career-${Date.now()}`
    const state = createInitialCareerState({
      eraId: era,
      ringName: ringName.trim(),
      realName: realName.trim(),
      origin,
      backgroundTrait: background,
      wrestlingStyles: styles as [WrestlingStyle, WrestlingStyle],
      alignment
    })
    
    const fullState = { ...state, sessionId }
    localStorage.setItem(`wwe-career-state-${sessionId}`, JSON.stringify(fullState))
    router.push(`/career/${sessionId}`)
  }

  const stepTitles = ['The Era', 'Identity', 'Origin', 'Background', 'Style', 'Alignment']

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8 md:p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-surface),_var(--color-background))] opacity-50" />

      <div className="z-10 w-full max-w-2xl">
        {/* Progress */}
        <div className="flex items-center justify-center gap-1 md:gap-2 mb-6 md:mb-8">
          {stepTitles.map((title, i) => (
            <div key={i} className="flex items-center gap-1 md:gap-2">
              <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                i <= step ? 'bg-accent text-white' : 'bg-surface border border-border text-secondary-text'
              }`}>
                {i + 1}
              </div>
              {i < stepTitles.length - 1 && (
                <div className={`w-4 md:w-8 h-0.5 ${i < step ? 'bg-accent' : 'bg-border'}`} />
              )}
            </div>
          ))}
        </div>

        <h1 className="font-bebas text-4xl md:text-5xl text-center text-primary-text tracking-wider mb-1 text-glow">
          {stepTitles[step]}
        </h1>
        <p className="text-center text-secondary-text text-sm mb-6 md:mb-8">
          {step === 0 && 'When does your journey begin?'}
          {step === 1 && 'Who are you?'}
          {step === 2 && 'Where did you come from?'}
          {step === 3 && 'What makes you special?'}
          {step === 4 && 'Pick two wrestling styles.'}
          {step === 5 && 'Are you here to be loved or feared?'}
        </p>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >

        {/* Step 0: Era */}
        {step === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ERAS.map(e => (
              <button
                key={e.id}
                onClick={() => setEra(e.id)}
                className={`p-4 rounded border text-left transition-all duration-300 touch-target ${
                  era === e.id 
                    ? 'border-gold bg-gold/10 shadow-[0_0_20px_rgba(212,160,23,0.2)]' 
                    : 'border-border hover:border-gold/50 bg-surface'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={era === e.id ? 'text-gold' : 'text-secondary-text'}><Clock size={20} /></span>
                  <span className="font-bold text-sm text-primary-text">{e.label}</span>
                </div>
                <p className="text-[11px] text-secondary-text leading-relaxed">{e.description}</p>
              </button>
            ))}
          </div>
        )}

        {/* Step 1: Name */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-secondary-text mb-2 block">Ring Name</label>
              <input
                type="text"
                value={ringName}
                onChange={e => setRingName(e.target.value)}
                placeholder='e.g. "The Reaper" Marcus King'
                className="w-full bg-surface border border-border text-primary-text p-4 rounded text-lg focus:outline-none focus:border-gold transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-secondary-text mb-2 block">Real Name</label>
              <input
                type="text"
                value={realName}
                onChange={e => setRealName(e.target.value)}
                placeholder="e.g. Marcus Johnson"
                className="w-full bg-surface border border-border text-primary-text p-4 rounded text-lg focus:outline-none focus:border-gold transition-colors"
              />
            </div>
          </div>
        )}

        {/* Step 2: Origin */}
        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ORIGINS.map(o => (
              <button
                key={o.id}
                onClick={() => setOrigin(o.id)}
                className={`p-4 rounded border text-left transition-all duration-300 touch-target ${
                  origin === o.id 
                    ? 'border-gold bg-gold/10 shadow-[0_0_20px_rgba(212,160,23,0.2)]' 
                    : 'border-border hover:border-gold/50 bg-surface'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={origin === o.id ? 'text-gold' : 'text-secondary-text'}>{o.icon}</span>
                  <span className="font-bold text-sm text-primary-text">{o.label}</span>
                </div>
                <p className="text-[11px] text-secondary-text leading-relaxed">{o.description}</p>
              </button>
            ))}
          </div>
        )}

        {/* Step 3: Background */}
        {step === 3 && (
          <div className="space-y-3">
            {BACKGROUNDS.map(b => (
              <button
                key={b.id}
                onClick={() => setBackground(b.id)}
                className={`w-full p-4 rounded border text-left transition-all duration-300 ${
                  background === b.id 
                    ? 'border-gold bg-gold/10 shadow-[0_0_20px_rgba(212,160,23,0.2)]' 
                    : 'border-border hover:border-gold/50 bg-surface'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm text-primary-text">{b.label}</span>
                  <span className="text-[10px] font-mono text-gold">{b.bonus}</span>
                </div>
                <p className="text-[11px] text-secondary-text mt-1">{b.description}</p>
              </button>
            ))}
          </div>
        )}

        {/* Step 4: Style */}
        {step === 4 && (
          <div>
            <p className="text-xs text-gold text-center mb-4">{styles.length}/2 selected</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {STYLES.map(s => (
                <button
                  key={s.id}
                  onClick={() => toggleStyle(s.id)}
                  disabled={styles.length >= 2 && !styles.includes(s.id)}
                  className={`p-4 rounded border text-center transition-all duration-300 touch-target ${
                    styles.includes(s.id)
                      ? 'border-gold bg-gold/10 shadow-[0_0_20px_rgba(212,160,23,0.2)]' 
                      : styles.length >= 2 
                        ? 'border-border bg-surface opacity-40 cursor-not-allowed' 
                        : 'border-border hover:border-gold/50 bg-surface'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className={styles.includes(s.id) ? 'text-gold' : 'text-secondary-text'}>{s.icon}</span>
                    <span className="font-bold text-xs text-primary-text">{s.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 5: Alignment */}
        {step === 5 && (
          <div className="grid grid-cols-2 gap-6">
            <button
              onClick={() => setAlignment('face')}
              className={`p-8 rounded border text-center transition-all duration-300 ${
                alignment === 'face'
                  ? 'border-blue-400 bg-blue-400/10 shadow-[0_0_30px_rgba(96,165,250,0.3)]'
                  : 'border-border hover:border-blue-400/50 bg-surface'
              }`}
            >
              <User size={48} className={`mx-auto mb-4 ${alignment === 'face' ? 'text-blue-400' : 'text-secondary-text'}`} />
              <h3 className="font-bebas text-3xl text-primary-text">BABYFACE</h3>
              <p className="text-[11px] text-secondary-text mt-2">Fight with honour. Win the crowd. Earn your spot the hard way.</p>
            </button>
            <button
              onClick={() => setAlignment('heel')}
              className={`p-8 rounded border text-center transition-all duration-300 ${
                alignment === 'heel'
                  ? 'border-red-400 bg-red-400/10 shadow-[0_0_30px_rgba(248,113,113,0.3)]'
                  : 'border-border hover:border-red-400/50 bg-surface'
              }`}
            >
              <Flame size={48} className={`mx-auto mb-4 ${alignment === 'heel' ? 'text-red-400' : 'text-secondary-text'}`} />
              <h3 className="font-bebas text-3xl text-primary-text">HEEL</h3>
              <p className="text-[11px] text-secondary-text mt-2">Cheat. Politic. Take shortcuts. The crowd hates you, but they can&apos;t look away.</p>
            </button>
          </div>
        )}
        </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between mt-6 md:mt-8 pb-safe">
          {step > 0 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-6 py-3 border border-border text-secondary-text rounded hover:border-gold/50 transition-colors touch-target"
            >
              Back
            </button>
          ) : <div />}

          {step < 5 ? (
            <button
              onClick={() => canProceed() && setStep(step + 1)}
              disabled={!canProceed()}
              className={`px-8 py-3 rounded font-bebas text-xl tracking-wider flex items-center gap-2 transition-all touch-target ${
                canProceed()
                  ? 'bg-accent hover:bg-accent/90 text-white cursor-pointer'
                  : 'bg-surface text-secondary-text cursor-not-allowed'
              }`}
            >
              Next <ChevronRight size={18} />
            </button>
          ) : (
            <button
              onClick={handleStart}
              className="px-8 py-3 bg-gold hover:bg-gold/90 text-background font-bebas text-xl tracking-wider rounded flex items-center gap-2 transition-all shadow-[0_0_30px_rgba(212,160,23,0.3)] touch-target"
            >
              BEGIN YOUR CAREER <ChevronRight size={18} />
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
