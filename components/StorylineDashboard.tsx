'use client'

import { memo } from 'react'
import { GameState } from '@/types/game'
import { Flag, Trophy, ShieldAlert, Film } from 'lucide-react'
import { motion } from 'framer-motion'

interface StorylineDashboardProps {
  state: GameState
}

export const StorylineDashboard = memo(function StorylineDashboard({ state }: StorylineDashboardProps) {
  const isWMSeason = state.upcomingPPV.name.includes('WrestleMania')
  
  const getActDescription = () => {
    switch (state.eraId) {
      case 'rock-n-wrestling':
        if (state.activeAct === 1) return "The Land Grab: Raid the territories and squash NWA promoters."
        if (state.activeAct === 2) return "The Gamble: Partner with MTV to expand, but risk alienating pure wrestling fans."
        if (state.activeAct === 3) return "The Federal Trial: Survive the government's steroid investigation."
        break;
      case 'new-generation':
        if (state.activeAct === 1) return "Cleaning House: Pivot away from the muscular giants of the 80s."
        if (state.activeAct === 2) return "The Cartoon Problem: Overcome the terrible gimmick era and the Bret vs Shawn ego clash."
        if (state.activeAct === 3) return "The Exodus: Navigate the massive departures of Nash and Hall."
        break;
      case 'attitude-era':
        if (state.activeAct === 1) return "Bret Stays: Navigate a locker room divided between Bret Hart and DX."
        if (state.activeAct === 2) return "The War: Survive the head-to-head ratings war against WCW Nitro."
        if (state.activeAct === 3) return "Invasion Looming: Prepare for the collapse of WCW and the incoming invasion."
        break;
      case 'ruthless-aggression':
        if (state.activeAct === 1) return "The Brand Split War: Manage the intense sabotage between RAW and SmackDown GMs."
        if (state.activeAct === 2) return "Reign of Terror: Balance Triple H's political power against pushing new talent."
        if (state.activeAct === 3) return "The Next Big Thing Leaves: Prevent Brock Lesnar from leaving the company."
        break;
      case 'tko-era':
        if (state.activeAct === 1) return "Synergy: Balance Netflix's demands with TKO's MMA synergy push."
        if (state.activeAct === 2) return "The Bloodline Collapse: Survive a massive real-life gang war within the Bloodline."
        if (state.activeAct === 3) return "Who Owns the Show: Defend your creative control against the corporate board."
        break;
    }
    return "Survive the wrestling business."
  }

  const actProgress = state.activeAct === 1 ? 33 : state.activeAct === 2 ? 66 : 100

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-surface border border-border p-4 rounded-lg shadow-2xl mb-6 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Film size={100} />
      </div>

      <div className="flex justify-between items-center border-b border-border/50 pb-2 mb-4">
        <h3 className="font-bebas text-2xl text-gold tracking-widest flex items-center gap-2">
          <Film size={20} />
          STORYLINE ENGINE
        </h3>
        {isWMSeason && (
          <span className="bg-gold/20 text-gold text-xs px-2 py-1 rounded font-bold border border-gold/50 flex items-center gap-1">
            <Trophy size={12} />
            ROAD TO WRESTLEMANIA
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Current Act Tracker */}
        <div className="bg-background border border-border/50 rounded p-3">
          <div className="flex items-center gap-2 mb-2">
            <Flag size={14} className="text-blue-400" />
            <span className="text-[10px] uppercase tracking-wider text-secondary-text">Current Act: Act {state.activeAct || 1}</span>
          </div>
          <p className="text-sm text-primary-text mb-3">
            {getActDescription()}
          </p>
          
          <div className="w-full bg-surface border border-border/50 rounded-full h-2 mb-1 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${actProgress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-accent h-2 rounded-full" 
            />
          </div>
          <div className="flex justify-between text-[10px] text-secondary-text uppercase tracking-widest">
            <span>Act I</span>
            <span>Act II</span>
            <span>Act III</span>
          </div>
        </div>

        {/* Dynamic Triggers */}
        <div className="bg-background border border-border/50 rounded p-3">
          <div className="flex items-center gap-2 mb-2">
            <ShieldAlert size={14} className="text-red-400" />
            <span className="text-[10px] uppercase tracking-wider text-secondary-text">Act Triggers & Pressures</span>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-secondary-text">WCW / AEW Threat Level</span>
              <span className="text-xs font-mono text-primary-text">{state.wcwThreatLevel}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-secondary-text">Senate / Board Heat</span>
              <span className="text-xs font-mono text-red-400">{state.senateHeat || state.boardHeat || 0}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-secondary-text">Locker Room Morale</span>
              <span className="text-xs font-mono text-primary-text">{state.lockerRoomMorale}%</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
})
