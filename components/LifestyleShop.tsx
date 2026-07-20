'use client'

import { memo } from 'react'
import { Dumbbell, Shield, Flame, Zap, Heart, Star, Lock } from 'lucide-react'

export interface SkillNode {
  id: string
  name: string
  cost: number // in training points
  description: string
  icon: React.ReactNode
  type: 'heat' | 'workrate' | 'charisma' | 'stamina' | 'loyalty'
  statBoost: number
  requires?: string
}

const SKILL_TREE: SkillNode[] = [
  // Tier 1
  { id: 't1_workrate', name: 'Basic Bumps', cost: 1, description: '+2 Workrate', icon: <Zap size={20} />, type: 'workrate', statBoost: 2 },
  { id: 't1_charisma', name: 'Mirror Promos', cost: 1, description: '+2 Charisma', icon: <Star size={20} />, type: 'charisma', statBoost: 2 },
  { id: 't1_stamina', name: 'Cardio', cost: 1, description: '+2 Stamina', icon: <Shield size={20} />, type: 'stamina', statBoost: 2 },
  
  // Tier 2
  { id: 't2_workrate', name: 'Chain Wrestling', cost: 2, description: '+4 Workrate', icon: <Zap size={20} />, type: 'workrate', statBoost: 4, requires: 't1_workrate' },
  { id: 't2_charisma', name: 'Crowd Work', cost: 2, description: '+4 Charisma', icon: <Star size={20} />, type: 'charisma', statBoost: 4, requires: 't1_charisma' },
  { id: 't2_stamina', name: 'Iron Man', cost: 2, description: '+4 Stamina', icon: <Shield size={20} />, type: 'stamina', statBoost: 4, requires: 't1_stamina' },
  
  // Tier 3
  { id: 't3_heat', name: 'Master Manipulator', cost: 3, description: '+5 Heat', icon: <Flame size={20} />, type: 'heat', statBoost: 5, requires: 't2_charisma' },
  { id: 't3_loyalty', name: 'Company Man', cost: 3, description: '+5 Loyalty', icon: <Heart size={20} />, type: 'loyalty', statBoost: 5, requires: 't2_stamina' }
]

interface LifestyleShopProps {
  trainingPoints: number
  perks: string[]
  onPurchase: (perkId: string, cost: number, statType: string, statBoost: number) => void
}

export const LifestyleShop = memo(function LifestyleShop({ trainingPoints, perks, onPurchase }: LifestyleShopProps) {
  
  const hasSkill = (id: string) => perks.includes(id)
  
  const canUnlock = (skill: SkillNode) => {
     if (hasSkill(skill.id)) return false
     if (skill.requires && !hasSkill(skill.requires)) return false
     return trainingPoints >= skill.cost
  }

  return (
    <div className="p-6 h-full flex flex-col gap-6 overflow-y-auto bg-gradient-to-b from-[#110f0c] to-black">
      <div className="text-center border-b border-border pb-6">
        <h2 className="font-bebas text-4xl text-primary-text tracking-wider flex items-center justify-center gap-3">
          <Dumbbell className="text-gold w-8 h-8" /> PERFORMANCE CENTER
        </h2>
        <p className="text-sm uppercase tracking-widest text-secondary-text mt-2">Spend Training Points to Upgrade Stats</p>
        <div className="mt-4 inline-block bg-surface border border-gold/50 rounded-full px-6 py-2">
           <span className="text-lg font-bebas text-gold">TRAINING POINTS: {trainingPoints}</span>
        </div>
      </div>

      <div className="flex-1 max-w-3xl mx-auto w-full">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SKILL_TREE.map(skill => {
               const owned = hasSkill(skill.id)
               const available = canUnlock(skill)
               const locked = !owned && skill.requires && !hasSkill(skill.requires)
               
               let borderColor = 'border-border'
               let bgColor = 'bg-surface'
               let iconColor = 'text-gray-500'
               
               if (owned) {
                  borderColor = 'border-gold'
                  bgColor = 'bg-gold/10'
                  iconColor = 'text-gold'
               } else if (available) {
                  borderColor = 'border-accent'
                  bgColor = 'bg-surface hover:bg-accent/10 cursor-pointer'
                  iconColor = 'text-accent'
               } else if (locked) {
                  borderColor = 'border-red-900/30'
                  bgColor = 'bg-black/50 opacity-50'
                  iconColor = 'text-red-900/50'
               }

               return (
                  <button
                     key={skill.id}
                     disabled={!available}
                     onClick={() => available && onPurchase(skill.id, skill.cost, skill.type, skill.statBoost)}
                     className={`p-6 rounded-xl border-2 transition-all flex flex-col items-center text-center relative ${borderColor} ${bgColor} ${available ? 'hover:scale-105 shadow-[0_0_15px_rgba(201,39,45,0.2)]' : ''}`}
                  >
                     {locked && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-xl z-10">
                           <Lock className="w-8 h-8 text-red-500/50" />
                        </div>
                     )}
                     
                     <div className={`p-4 rounded-full mb-3 ${owned ? 'bg-gold/20' : available ? 'bg-accent/20' : 'bg-background'}`}>
                        <div className={iconColor}>{skill.icon}</div>
                     </div>
                     
                     <h3 className={`font-bebas text-xl tracking-wider mb-1 ${owned ? 'text-gold' : available ? 'text-white' : 'text-gray-500'}`}>
                        {skill.name}
                     </h3>
                     
                     <p className="text-xs font-serif text-secondary-text mb-4 min-h-[32px]">
                        {skill.description}
                     </p>
                     
                     <div className="mt-auto pt-4 border-t border-border/50 w-full">
                        {owned ? (
                           <span className="font-bebas text-gold tracking-widest text-sm">UNLOCKED</span>
                        ) : (
                           <span className={`font-bebas tracking-widest text-sm ${trainingPoints >= skill.cost && !locked ? 'text-green-400' : 'text-red-400'}`}>
                              COST: {skill.cost} TP
                           </span>
                        )}
                     </div>
                     
                     {/* Connecting Lines (visual only, simplified for grid) */}
                     {skill.requires && (
                        <div className="absolute -top-4 left-1/2 w-px h-4 bg-border/50"></div>
                     )}
                  </button>
               )
            })}
         </div>
      </div>
    </div>
  )
})
