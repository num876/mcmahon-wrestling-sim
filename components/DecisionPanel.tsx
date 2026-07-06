import { Choice } from '@/types/game'
import { DollarSign, Users, Clapperboard, Megaphone, Scale } from 'lucide-react'

interface DecisionPanelProps {
  choices: Choice[]
  onMakeDecision: (choiceId: string) => void
  disabled?: boolean
}

export function DecisionPanel({ choices, onMakeDecision, disabled }: DecisionPanelProps) {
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

  const categoryIcons = {
    'financial': <DollarSign size={14} className="text-green-400" />,
    'talent': <Users size={14} className="text-blue-400" />,
    'creative': <Clapperboard size={14} className="text-purple-400" />,
    'pr': <Megaphone size={14} className="text-yellow-400" />,
    'legal': <Scale size={14} className="text-gray-400" />
  }

  return (
    <div className="bg-surface border-t border-border p-6 mt-auto">
      <h3 className="font-bebas text-2xl tracking-wide text-primary-text mb-4">Executive Decision</h3>
      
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
              {(choice.expectedCost || choice.expectedMorale) && (
                <div className="flex justify-between items-center text-xs font-mono mb-1">
                  {choice.expectedCost && (
                    <span className={choice.expectedCost.startsWith('-') ? 'text-red-400' : 'text-green-400'}>
                      Cost: {choice.expectedCost}
                    </span>
                  )}
                  {choice.expectedMorale && (
                    <span className={choice.expectedMorale.startsWith('-') ? 'text-red-400' : 'text-green-400'}>
                      Morale: {choice.expectedMorale}
                    </span>
                  )}
                </div>
              )}
              {choice.hint && (
                <p className="text-[10px] text-secondary-text leading-tight">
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

