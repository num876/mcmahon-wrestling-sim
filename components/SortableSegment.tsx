import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { BookedSegment, SegmentType, SegmentStyle, Talent } from '@/types/game'

interface SortableSegmentProps {
  segment: BookedSegment
  index: number
  totalSegments: number
  roster: Talent[]
  styles: SegmentStyle[]
  onUpdate: (id: string, field: keyof BookedSegment, value: string | string[]) => void
  onTalentToggle: (segId: string, talentId: string) => void
  onAutoBook: (segId: string) => void
  onRemove: (id: string) => void
}

export function SortableSegment({
  segment,
  index,
  totalSegments,
  roster,
  styles,
  onUpdate,
  onTalentToggle,
  onAutoBook,
  onRemove
}: SortableSegmentProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: segment.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    opacity: isDragging ? 0.8 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} className="bg-[#1a1815] border border-border p-3 rounded flex flex-col gap-3 relative">
      <div className="flex justify-between items-center border-b border-border/30 pb-2">
        <div className="flex items-center gap-2">
          {/* Drag Handle */}
          <div 
            {...attributes} 
            {...listeners} 
            className="cursor-grab hover:text-gold text-gray-500 px-1 select-none"
            title="Drag to reorder"
          >
            ⋮⋮
          </div>
          <span className="font-bebas text-lg text-gray-300">SEGMENT {index + 1}</span>
          <button 
            onClick={() => onAutoBook(segment.id)}
            className="text-gold/50 hover:text-gold text-xs px-1"
            title="Auto-fill from active feud"
          >
            ⚡
          </button>
          {totalSegments > 4 && (
            <button 
              onClick={() => onRemove(segment.id)}
              className="text-accent hover:text-red-400 text-xs px-1"
              title="Remove Segment"
            >
              ✕
            </button>
          )}
        </div>
        <div className="flex gap-2">
          <select 
            className="bg-background border border-border text-sm p-1 rounded font-sans"
            value={segment.type}
            onChange={(e) => onUpdate(segment.id, 'type', e.target.value as SegmentType)}
          >
            <option value="Promo">Promo</option>
            <option value="Match">Match</option>
            <option value="Backstage">Backstage</option>
            <option value="Cinematic">Cinematic (High Cost, High Reward)</option>
          </select>
          <select 
            className="bg-background border border-border text-sm p-1 rounded font-sans max-w-[120px] truncate"
            value={segment.style}
            onChange={(e) => onUpdate(segment.id, 'style', e.target.value as SegmentStyle)}
          >
            {styles.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>
      
      <div>
        <div className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Select Talent (Max 4)</div>
        <div className="flex flex-wrap gap-2">
          {roster.map(t => {
            const isSelected = segment.talentIds.includes(t.id)
            return (
              <button
                key={t.id}
                onClick={() => onTalentToggle(segment.id, t.id)}
                className={`text-xs px-2 py-1 rounded transition-colors ${
                  isSelected 
                    ? 'bg-gold text-black font-bold' 
                    : 'bg-background border border-border/50 text-gray-400 hover:border-gold hover:text-white'
                }`}
              >
                {t.name}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
