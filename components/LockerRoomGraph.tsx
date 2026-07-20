'use client'

import { memo } from 'react'
import { Users, Shield, Swords } from 'lucide-react'
import { motion } from 'framer-motion'

interface Relationship {
  name: string
  affinity: number
}

interface LockerRoomGraphProps {
  relationships: Relationship[]
}

export const LockerRoomGraph = memo(function LockerRoomGraph({ relationships = [] }: LockerRoomGraphProps) {
  const allies = relationships.filter(r => r.affinity >= 20).sort((a, b) => b.affinity - a.affinity)
  const enemies = relationships.filter(r => r.affinity <= -20).sort((a, b) => a.affinity - b.affinity)
  const neutral = relationships.filter(r => r.affinity > -20 && r.affinity < 20).sort((a, b) => b.affinity - a.affinity)

  const renderCard = (r: Relationship, type: 'ally' | 'enemy' | 'neutral', index: number) => {
    let colorClass = 'text-gray-400 border-border bg-surface'
    let icon = <Users size={16} />
    
    if (type === 'ally') {
      colorClass = 'text-blue-400 border-blue-900/50 bg-blue-900/10'
      icon = <Shield size={16} className="text-blue-400" />
    } else if (type === 'enemy') {
      colorClass = 'text-red-400 border-red-900/50 bg-red-900/10'
      icon = <Swords size={16} className="text-red-400" />
    }

    return (
      <motion.div 
        key={r.name} 
        initial={{ opacity: 0, x: type === 'enemy' ? 50 : -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        className={`flex items-center justify-between p-3 rounded border ${colorClass}`}
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-bebas text-lg tracking-wider text-primary-text">{r.name}</span>
        </div>
        <div className="text-xs font-mono">
          {r.affinity > 0 ? '+' : ''}{r.affinity}
        </div>
      </motion.div>
    )
  }

  return (
    <div className="p-4 h-full flex flex-col gap-6">
      <div className="text-center border-b border-border pb-4">
        <h2 className="font-bebas text-3xl text-primary-text tracking-wider flex items-center justify-center gap-2">
          <Users className="text-blue-400" /> LOCKER ROOM
        </h2>
        <p className="text-[10px] uppercase tracking-widest text-secondary-text mt-1">Friends, Enemies, and Politics</p>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto scrollbar-thin">
        {relationships.length === 0 && (
          <div className="text-center text-secondary-text text-sm p-4 border border-dashed border-border rounded">
            You haven&apos;t made any friends or enemies yet. Go pick a fight.
          </div>
        )}

        {allies.length > 0 && (
          <div>
            <h3 className="text-[10px] font-bebas tracking-widest text-blue-400 mb-2 uppercase">Allies</h3>
            <div className="space-y-2">
              {allies.map((r, idx) => renderCard(r, 'ally', idx))}
            </div>
          </div>
        )}

        {enemies.length > 0 && (
          <div>
            <h3 className="text-[10px] font-bebas tracking-widest text-red-400 mb-2 uppercase">Enemies</h3>
            <div className="space-y-2">
              {enemies.map((r, idx) => renderCard(r, 'enemy', idx))}
            </div>
          </div>
        )}

        {neutral.length > 0 && (
          <div>
            <h3 className="text-[10px] font-bebas tracking-widest text-secondary-text mb-2 uppercase">Neutral</h3>
            <div className="space-y-2">
              {neutral.map((r, idx) => renderCard(r, 'neutral', idx))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
})
