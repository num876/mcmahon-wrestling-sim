'use client'

import { memo } from 'react'
import { Talent } from '@/types/game'
import { X, DollarSign, Ban, Trash2 } from 'lucide-react'
import { WrestlerImage } from './WrestlerImage'

interface TalentModalProps {
  talent: Talent
  cashReserves: number
  onClose: () => void
  onAction: (actionId: 'bonus' | 'suspend' | 'fire', talentId: string, cost?: number) => void
}

export const TalentModal = memo(function TalentModal({ talent, cashReserves, onClose, onAction }: TalentModalProps) {
  const BONUS_COST = 0.05 // $50k

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-surface border border-border w-full max-w-md rounded-lg flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-border/50 bg-background/50">
          <div className="flex items-center gap-3">
            <WrestlerImage name={talent.name} className="w-12 h-12 rounded-full border-2 border-border/50 shadow-lg" />
            <div>
              <h2 className="font-bebas text-2xl text-primary-text tracking-wide leading-none">{talent.name}</h2>
              <span className="text-[10px] uppercase text-secondary-text tracking-widest">{talent.currentTitle || talent.role}</span>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded transition-colors text-secondary-text hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          <div className="grid grid-cols-2 gap-4 text-sm font-mono">
            <div className="bg-background p-3 border border-border/50 rounded">
              <div className="text-[10px] text-secondary-text uppercase tracking-widest mb-1 font-sans">Salary</div>
              <div className="text-green-400">${talent.salary}M/yr</div>
            </div>
            <div className="bg-background p-3 border border-border/50 rounded">
              <div className="text-[10px] text-secondary-text uppercase tracking-widest mb-1 font-sans">Contract Exp.</div>
              <div className={talent.contractExpiry.includes('months') && parseInt(talent.contractExpiry) <= 6 ? 'text-red-400' : 'text-primary-text'}>
                {talent.contractExpiry}
              </div>
            </div>
            <div className="bg-background p-3 border border-border/50 rounded">
              <div className="text-[10px] text-secondary-text uppercase tracking-widest mb-1 font-sans">Heat</div>
              <div className="text-gold">{talent.heat}/100</div>
            </div>
            <div className="bg-background p-3 border border-border/50 rounded">
              <div className="text-[10px] text-secondary-text uppercase tracking-widest mb-1 font-sans">Loyalty</div>
              <div className={talent.loyalty < 40 ? 'text-red-400 animate-pulse' : 'text-blue-400'}>
                {talent.loyalty}/100
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bebas text-lg tracking-wider text-secondary-text border-b border-border/50 pb-1">Relationships</h3>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-secondary-text text-[10px] uppercase tracking-widest w-16">Faction:</span>
                {talent.faction ? (
                  <span className="text-gold font-bebas text-lg tracking-widest">{talent.faction}</span>
                ) : (
                  <span className="text-primary-text/30 italic">None</span>
                )}
              </div>
              <div className="flex items-start gap-2 text-sm">
                <span className="text-secondary-text text-[10px] uppercase tracking-widest w-16 mt-1">Allies:</span>
                <div className="flex flex-wrap gap-2 flex-1">
                  {talent.allies && talent.allies.length > 0 ? (
                    talent.allies.map(ally => (
                      <span key={ally} className="bg-background border border-border/50 px-2 py-0.5 rounded text-xs">
                        {ally}
                      </span>
                    ))
                  ) : (
                    <span className="text-primary-text/30 italic mt-0.5">A lone wolf.</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bebas text-lg tracking-wider text-secondary-text border-b border-border/50 pb-1">Executive Actions</h3>
            
            <button 
              onClick={() => onAction('bonus', talent.id, BONUS_COST)}
              disabled={cashReserves < BONUS_COST}
              className="w-full flex items-center justify-between p-3 bg-background border border-border hover:border-green-500/50 hover:bg-green-500/10 transition-colors rounded group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center gap-3">
                <DollarSign size={16} className="text-green-500" />
                <div className="text-left">
                  <div className="text-sm font-bold group-hover:text-green-400 transition-colors">Offer Loyalty Bonus</div>
                  <div className="text-[10px] text-secondary-text uppercase">Significantly increases loyalty</div>
                </div>
              </div>
              <span className="font-mono text-sm text-green-500">-$0.05M</span>
            </button>

            <button 
              onClick={() => {
                if (confirm('Are you sure? Suspending talent lowers morale and pisses them off.')) {
                  onAction('suspend', talent.id)
                }
              }}
              className="w-full flex items-center justify-between p-3 bg-background border border-border hover:border-yellow-500/50 hover:bg-yellow-500/10 transition-colors rounded group"
            >
              <div className="flex items-center gap-3">
                <Ban size={16} className="text-yellow-500" />
                <div className="text-left">
                  <div className="text-sm font-bold group-hover:text-yellow-400 transition-colors">Suspend (30 Days)</div>
                  <div className="text-[10px] text-secondary-text uppercase">Reduces heat and loyalty</div>
                </div>
              </div>
            </button>

            <button 
              onClick={() => {
                if (confirm('FIRE them? This will cause a massive morale drop and they will likely jump to the competition. Are you sure?')) {
                  onAction('fire', talent.id)
                }
              }}
              className="w-full flex items-center justify-between p-3 bg-background border border-border hover:border-red-500/50 hover:bg-red-500/10 transition-colors rounded group"
            >
              <div className="flex items-center gap-3">
                <Trash2 size={16} className="text-red-500" />
                <div className="text-left">
                  <div className="text-sm font-bold group-hover:text-red-400 transition-colors">Terminate Contract</div>
                  <div className="text-[10px] text-secondary-text uppercase">Permanently remove from roster</div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
})
