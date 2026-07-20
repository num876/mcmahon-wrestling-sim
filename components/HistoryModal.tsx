import { PastShow, BookedSegment, Talent } from '@/types/game'

interface HistoryModalProps {
  shows: PastShow[]
  roster: Talent[]
  onClose: () => void
}

export function HistoryModal({ shows, roster, onClose }: HistoryModalProps) {
  const getTalentName = (id: string) => roster.find(t => t.id === id)?.name || id
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-surface border border-border rounded-md w-full max-w-4xl h-[80vh] flex flex-col">
        <div className="flex justify-between items-center p-4 border-b border-border/50">
          <h2 className="text-2xl font-bebas text-gold tracking-widest">Booking History</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white font-bold text-xl px-2">✕</button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin">
          {shows.length === 0 ? (
            <div className="text-center text-gray-500 italic py-10">No past shows recorded yet.</div>
          ) : (
            shows.map((show, idx) => (
              <div key={idx} className="bg-background border border-border/50 rounded p-4">
                <div className="flex justify-between items-center mb-4 border-b border-border/30 pb-2">
                  <div className="flex items-center gap-4">
                    <span className="font-bebas text-xl text-primary-text">TURN {show.turn}</span>
                    <span className="text-sm font-mono text-secondary-text">{show.date}</span>
                  </div>
                  <div className="text-gold font-mono font-bold">
                    RATING: {show.rating?.toFixed(2)}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {show.card && show.card.length > 0 ? show.card.map((segment: BookedSegment, sIdx: number) => (
                    <div key={sIdx} className="bg-surface border border-border/30 p-2 rounded text-xs">
                      <div className="flex justify-between mb-1">
                        <span className="font-bold text-gray-300">SEGMENT {sIdx + 1}</span>
                        <span className="text-gold/80">{segment.style}</span>
                      </div>
                      <div className="text-gray-400 truncate">
                        {segment.talentIds.length > 0 ? segment.talentIds.map(getTalentName).join(' vs ') : 'Empty Segment'}
                      </div>
                    </div>
                  )) : (
                    <div className="text-xs text-gray-500 italic">No card booked for this turn.</div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
