import { GameState } from '@/types/game'

interface Props {
  state: GameState
  onPurchaseUpgrade: (upgradeId: string, cost: number) => void
}

const AVAILABLE_UPGRADES = [
  {
    id: 'pyro-level-1',
    name: 'Advanced Pyrotechnics',
    description: 'Boosts weekly TV ratings slightly by improving the visual presentation of entrances.',
    cost: 5.0,
    requiredEra: null,
  },
  {
    id: 'stadium-shows',
    name: 'Stadium Infrastructure',
    description: 'Allows hosting PPVs in massive stadiums. Dramatically increases PPV buyrate and revenue.',
    cost: 15.0,
    requiredEra: null,
  },
  {
    id: 'streaming-network',
    name: 'Launch Global Network',
    description: 'Bypass traditional PPV providers. Guarantees a steady stream of massive monthly income.',
    cost: 50.0,
    requiredEra: 'tko-era',
  },
  {
    id: 'talent-wellness',
    name: 'Wellness Policy & Rehab',
    description: 'Reduces the likelihood of talent failing drug tests or getting injured. Boosts locker room morale.',
    cost: 8.0,
    requiredEra: null,
  }
]

export function ProductionUpgrades({ state, onPurchaseUpgrade }: Props) {
  const activeUpgrades = state.upgrades || []

  return (
    <div className="bg-[#110f0c] border border-border p-4 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bebas text-xl text-gold tracking-wide">PRODUCTION UPGRADES</h3>
        <span className="text-xs font-sans tracking-widest text-secondary-text">INVEST IN THE PRODUCT</span>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto pr-2 scrollbar-thin">
        {AVAILABLE_UPGRADES.map((upgrade) => {
          // Check if era matches (if required)
          if (upgrade.requiredEra && upgrade.requiredEra !== state.eraId && state.eraId !== 'tko-era') {
            return null // Hide future tech in old eras
          }

          const isPurchased = activeUpgrades.includes(upgrade.id)
          const canAfford = state.cashReserves >= upgrade.cost

          return (
            <div key={upgrade.id} className={`p-4 border ${isPurchased ? 'border-gold bg-gold/10' : 'border-border bg-surface'}`}>
              <div className="flex justify-between items-start mb-2">
                <div className="font-bebas text-lg tracking-wide text-primary-text">{upgrade.name}</div>
                {!isPurchased && (
                  <button
                    onClick={() => onPurchaseUpgrade(upgrade.id, upgrade.cost)}
                    disabled={!canAfford}
                    className={`px-3 py-1 text-xs font-bebas tracking-widest transition-colors ${
                      canAfford 
                        ? 'bg-accent text-background hover:bg-gold' 
                        : 'bg-surface text-secondary-text border border-border opacity-50 cursor-not-allowed'
                    }`}
                  >
                    BUY - ${upgrade.cost.toFixed(1)}M
                  </button>
                )}
                {isPurchased && (
                  <span className="text-xs font-bebas tracking-widest text-gold bg-gold/20 px-2 py-1 rounded">
                    ACTIVE
                  </span>
                )}
              </div>
              <p className="text-xs text-secondary-text font-serif leading-relaxed">
                {upgrade.description}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
