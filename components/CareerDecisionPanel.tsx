'use client'

import { CareerState, CareerChoice } from '@/types/career'
import { Handshake, Heart, Clapperboard, Swords, User } from 'lucide-react'

interface CareerDecisionPanelProps {
  choices: CareerChoice[]
  onMakeDecision: (choiceId: string) => void
  disabled?: boolean
}

export function CareerDecisionPanel({ choices, onMakeDecision, disabled }: CareerDecisionPanelProps) {
  const riskStyles = {
    'safe': 'border-gold/50 hover:border-gold hover:bg-gold/10 text-primary-text',
    'bold': 'border-orange-500/50 hover:border-orange-500 hover:bg-orange-500/10 text-primary-text',
    'scorched-earth': 'border-accent/50 hover:border-accent hover:bg-accent/10 hover:shadow-[0_0_15px_rgba(201,39,45,0.5)] text-primary-text animate-pulse-slow'
  }

  const riskLabels = {
    'safe': 'Safe',
    'bold': 'Bold',
    'scorched-earth': 'Scorched Earth'
  }

  const categoryIcons: Record<string, React.ReactNode> = {
    'politic': <Handshake size={14} className="text-purple-400" />,
    'loyalty': <Heart size={14} className="text-blue-400" />,
    'creative': <Clapperboard size={14} className="text-yellow-400" />,
    'rivalry': <Swords size={14} className="text-red-400" />,
    'personal': <User size={14} className="text-green-400" />
  }

  const categoryLabels: Record<string, string> = {
    'politic': 'Backstage',
    'loyalty': 'Loyalty',
    'creative': 'Creative',
    'rivalry': 'Rivalry',
    'personal': 'Personal'
  }

  return (
    <div className="bg-surface border-t border-border p-6 mt-auto">
      <h3 className="font-bebas text-2xl tracking-wide text-primary-text mb-4">Your Call</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {choices.map(choice => (
          <button
            key={choice.id}
            onClick={() => onMakeDecision(choice.id)}
            disabled={disabled}
            className={`
              relative p-4 rounded text-left border transition-all duration-300 flex flex-col h-full
              ${riskStyles[choice.risk]}
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              group
            `}
          >
            <div className="absolute top-0 right-0 bg-background border-b border-l border-inherit px-2 py-0.5 rounded-bl text-[9px] uppercase tracking-widest font-bold flex items-center gap-1">
              {choice.category && categoryIcons[choice.category]}
              {riskLabels[choice.risk]}
            </div>
            
            <p className="font-bold text-sm mt-4 mb-4 leading-snug flex-1">{choice.label}</p>
            
            <div className="flex flex-col gap-1 w-full mt-auto pt-3 border-t border-border/50">
              {(choice.expectedHeat || choice.expectedLoyalty) && (
                <div className="flex justify-between items-center text-xs font-mono mb-1">
                  {choice.expectedHeat && (
                    <span className={choice.expectedHeat.startsWith('-') ? 'text-red-400' : 'text-green-400'}>
                      Heat: {choice.expectedHeat}
                    </span>
                  )}
                  {choice.expectedLoyalty && (
                    <span className={choice.expectedLoyalty.startsWith('-') ? 'text-red-400' : 'text-green-400'}>
                      Loyalty: {choice.expectedLoyalty}
                    </span>
                  )}
                </div>
              )}
              {choice.category && (
                <span className="text-[9px] uppercase tracking-wider text-secondary-text flex items-center gap-1">
                  {categoryIcons[choice.category]} {categoryLabels[choice.category]}
                </span>
              )}
              {choice.hint && (
                <p className="text-[10px] text-secondary-text leading-tight mt-1">
                  {choice.hint}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
