'use client'

import { memo } from 'react'
import { PlayerWrestler, CareerMilestone } from '@/types/career'
import { 
  Flame, Heart, Zap, Shield, Brain, Users, Smartphone, 
  Trophy, Star, Crown, Swords, Award, Film
} from 'lucide-react'
import { motion } from 'framer-motion'

interface CharacterSheetProps {
  player: PlayerWrestler
  milestones: CareerMilestone[]
  contractWeeksRemaining: number
  weeklySalary: number
  bankBalance?: number
  turn: number
  date: string
  backstageHeat: number
  currentArc?: { id: string; name: string; week: number }
  crossroadsPending?: boolean
  onPromoTrigger?: () => void
}

export const CharacterSheet = memo(function CharacterSheet({ player, milestones, contractWeeksRemaining, weeklySalary, bankBalance = 0, turn, date, backstageHeat, currentArc, crossroadsPending, onPromoTrigger }: CharacterSheetProps) {
  const statBar = (label: string, value: number, icon: React.ReactNode, color: string) => (
    <div className="flex items-center gap-2 mb-2">
      <div className="w-5 flex justify-center">{icon}</div>
      <span className="text-[10px] uppercase tracking-wider text-secondary-text w-20">{label}</span>
      <div className="flex-1 bg-background rounded-full h-2 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`h-full rounded-full ${color}`} 
        />
      </div>
      <span className="text-xs font-mono text-primary-text w-8 text-right">{value}</span>
    </div>
  )

  const positionLabels: Record<string, string> = {
    'dark-match': 'Dark Match',
    'pre-show': 'Pre-Show',
    'opener': 'Opener',
    'lower-midcard': 'Lower Midcard',
    'midcard': 'Midcard',
    'upper-midcard': 'Upper Midcard',
    'main-event': 'Main Event'
  }

  const positionColors: Record<string, string> = {
    'dark-match': 'text-gray-500',
    'pre-show': 'text-gray-400',
    'opener': 'text-blue-400',
    'lower-midcard': 'text-cyan-400',
    'midcard': 'text-yellow-400',
    'upper-midcard': 'text-orange-400',
    'main-event': 'text-gold'
  }

  const achievedCount = milestones.filter(m => m.achieved).length

  return (
    <div className="bg-surface border-r border-border p-4 flex flex-col gap-4 overflow-y-auto scrollbar-thin">
      {/* Header */}
      <div className="text-center border-b border-border pb-4">
        <h2 className="font-bebas text-3xl text-primary-text tracking-wider">{player.ringName}</h2>
        <p className="text-[10px] text-secondary-text uppercase tracking-widest">{player.realName}</p>
        <div className="flex justify-center items-center gap-2 mt-2">
          <span className={`text-xs font-bold uppercase tracking-wider ${player.alignment === 'face' ? 'text-blue-400' : 'text-red-400'}`}>
            {player.alignment}
          </span>
          <span className="text-border">•</span>
          <span className={`text-xs font-bold uppercase tracking-wider ${positionColors[player.cardPosition]}`}>
            {positionLabels[player.cardPosition]}
          </span>
        </div>
        {player.currentTitle && (
          <div className="mt-2 bg-gold/20 border border-gold/50 rounded px-3 py-1 inline-flex items-center gap-1">
            <Crown size={12} className="text-gold" />
            <span className="text-xs font-bold text-gold">{player.currentTitle}</span>
          </div>
        )}
        {player.faction && (
          <div className="mt-1 bg-purple-500/20 border border-purple-500/50 rounded px-3 py-1 inline-flex items-center gap-1">
            <Users size={12} className="text-purple-400" />
            <span className="text-xs font-bold text-purple-400">{player.faction}</span>
          </div>
        )}
      </div>

      {/* Storyline Tracker */}
      <div className="bg-background border border-border/50 rounded p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Film size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-wider text-secondary-text">Active Storyline</span>
          </div>
          {currentArc && (
            <span className="text-[10px] uppercase tracking-widest text-gold bg-gold/10 px-2 py-0.5 rounded">
              Week {currentArc.week}
            </span>
          )}
        </div>
        
        {crossroadsPending ? (
          <div className="flex items-center gap-2 text-accent bg-accent/10 border border-accent/20 p-2 rounded">
            <Award size={14} className="animate-pulse" />
            <span className="text-xs font-bold tracking-widest uppercase">Crossroads Pending</span>
          </div>
        ) : currentArc ? (
          <p className="text-sm font-bebas text-primary-text tracking-wide">{currentArc.name}</p>
        ) : (
          <p className="text-xs text-secondary-text italic">No active storylines. Compete in matches to get noticed.</p>
        )}
      </div>

      {/* Stats */}
      <div>
        <h4 className="font-bebas text-sm tracking-widest text-secondary-text mb-2">ATTRIBUTES</h4>
        {statBar('Heat', player.heat, <Flame size={12} className="text-orange-400" />, 'bg-orange-500')}
        {statBar('Workrate', player.workrate, <Zap size={12} className="text-yellow-400" />, 'bg-yellow-500')}
        {statBar('Charisma', player.charisma, <Star size={12} className="text-pink-400" />, 'bg-pink-500')}
        {statBar('Stamina', player.stamina, <Shield size={12} className="text-green-400" />, 'bg-green-500')}
        {statBar('Loyalty', player.loyalty, <Heart size={12} className="text-blue-400" />, 'bg-blue-500')}
        {statBar('Trouble', backstageHeat, <Flame size={12} className="text-red-400" />, 'bg-red-500')}
        
        {onPromoTrigger && (
           <button 
             onClick={onPromoTrigger}
             className="w-full mt-3 bg-background border border-gold/50 text-gold hover:bg-gold hover:text-black transition-colors font-bebas tracking-widest py-2 rounded text-sm flex items-center justify-center gap-2"
           >
             <Flame size={14} /> CUT A PROMO
           </button>
        )}
      </div>

      {/* Backstage */}
      <div className="bg-background border border-border/50 rounded p-3">
        <div className="flex items-center gap-2 mb-2">
          <Users size={14} className="text-purple-400" />
          <span className="text-[10px] uppercase tracking-wider text-secondary-text">Backstage</span>
        </div>
        <div className="mb-2">
          <span className="text-[10px] uppercase tracking-wider text-green-400 block mb-1">Allies</span>
          <p className="text-xs font-mono text-primary-text">{player.allies?.join(', ') || 'None'}</p>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-wider text-red-400 block mb-1">Enemies</span>
          <p className="text-xs font-mono text-primary-text">{player.enemies?.join(', ') || 'None'}</p>
        </div>
      </div>

      {/* Social Media */}
      <div className="bg-background border border-border/50 rounded p-3">
        <div className="flex items-center gap-2 mb-1">
          <Smartphone size={14} className="text-blue-400" />
          <span className="text-[10px] uppercase tracking-wider text-secondary-text">Social Media</span>
        </div>
        <p className="font-mono text-lg text-primary-text">
          {player.socialMediaFollowers < 1000 
            ? `${player.socialMediaFollowers}K followers`
            : `${(player.socialMediaFollowers / 1000).toFixed(1)}M followers`}
        </p>
      </div>

      {/* Contract */}
      <div className="bg-background border border-border/50 rounded p-3">
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase tracking-wider text-secondary-text">Contract</span>
          <span className={`text-xs font-mono ${contractWeeksRemaining <= 8 ? 'text-red-400 animate-pulse' : 'text-primary-text'}`}>
            {contractWeeksRemaining} weeks
          </span>
        </div>
        <div className="flex justify-between items-center mt-1">
          <span className="text-[10px] uppercase tracking-wider text-secondary-text">Salary</span>
          <span className="text-xs font-mono text-green-400">${weeklySalary || 0.3}k/wk</span>
        </div>
        <div className="flex justify-between items-center mt-1">
          <span className="text-[10px] uppercase tracking-wider text-secondary-text">Bank Balance</span>
          <span className="text-xs font-mono text-gold">${bankBalance.toLocaleString()}</span>
        </div>
      </div>

      {/* Hall of Fame Tracker */}
      <div className="bg-background border border-border/50 rounded p-3">
        <h4 className="font-bebas text-sm tracking-widest text-gold mb-2 text-center border-b border-border/50 pb-1">HALL OF FAME TRACKER</h4>
        <div className="flex justify-between items-center mt-2">
          <span className="text-[10px] uppercase tracking-wider text-secondary-text">Titles Won</span>
          <span className="text-xs font-mono text-primary-text">{player.championshipsWon || 0}</span>
        </div>
        <div className="flex justify-between items-center mt-1">
          <span className="text-[10px] uppercase tracking-wider text-secondary-text">5-Star Matches</span>
          <span className="text-xs font-mono text-primary-text">{player.fiveStarMatches || 0}</span>
        </div>
        <div className="flex justify-between items-center mt-1">
          <span className="text-[10px] uppercase tracking-wider text-secondary-text">WM Main Events</span>
          <span className="text-xs font-mono text-primary-text">{player.wrestleManiaMainEvents || 0}</span>
        </div>
      </div>

      {/* Milestones */}
      <div>
        <h4 className="font-bebas text-sm tracking-widest text-secondary-text mb-2">
          MILESTONES <span className="text-gold">{achievedCount}/{milestones.length}</span>
        </h4>
        <div className="space-y-1">
          {milestones.map(m => (
            <div key={m.id} className={`flex items-center gap-2 text-xs ${m.achieved ? 'text-gold' : 'text-secondary-text/50'}`}>
              {m.achieved ? <Trophy size={10} className="text-gold" /> : <div className="w-[10px] h-[10px] rounded-full border border-border" />}
              <span className={m.achieved ? 'font-bold tracking-wider' : ''}>{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Meta */}
      <div className="mt-auto border-t border-border pt-3 text-center">
        <p className="text-[10px] text-secondary-text uppercase tracking-widest">Turn {turn} • {date}</p>
      </div>
    </div>
  )
})
