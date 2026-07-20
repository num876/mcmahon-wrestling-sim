'use client'

import { useState, useEffect } from 'react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Talent, BookedSegment, SegmentType, SegmentStyle, Feud, SEGMENT_COSTS } from '@/types/game'
import { SortableSegment } from '@/components/SortableSegment'

interface CardBuilderProps {
  roster: Talent[]
  feuds?: Feud[]
  onCardUpdate: (card: BookedSegment[]) => void
}

const MATCH_STYLES: SegmentStyle[] = ['1v1', 'Tag Team', 'Triple Threat', 'Steel Cage', 'Hell in a Cell', 'TLC', 'Submission', 'Hardcore', 'Distraction Finish', 'Post-Match Beatdown']
const PROMO_STYLES: SegmentStyle[] = ['In-Ring Promo', 'Backstage Interview', 'Contract Signing', 'Video Package', 'Face Turn Promo', 'Heel Turn Promo', 'Tag Team Formation', 'Faction Formation', 'Tag Team Breakup', 'Shocking Betrayal', 'Open Challenge', 'Pipebomb Promo', 'Shoot Interview', 'Funeral / Eulogy', 'Wedding Ceremony', 'Championship Coronation', 'Retirement Speech', 'Apology Segment', 'Musical Performance', 'Highlight Reel / Talk Show', 'Lie Detector Test', 'In-Ring Debate', 'Town Hall', 'Call-out Promo', 'Disrespect Rival Property', 'Staredown']
const BACKSTAGE_STYLES: SegmentStyle[] = ['Backstage Brawl', 'Executive Meeting', 'Parking Lot Assault', 'Locker Room Confrontation', 'GM Office Demands', 'Contract Dispute', 'Brawl in the Crowd', 'Bar Room Brawl', 'Pull-apart Brawl', 'Sneak Attack', 'Ambush During Entrance', 'Locker Room Sabotage', 'Security Escort', 'Confronting the Board']
const CINEMATIC_STYLES: SegmentStyle[] = ['Limo Explosion', 'House Invasion Angle', 'Medical Facility Attack', 'Drive-By Assault', 'Hostage Situation', 'Superstar Arrested', 'Training Montage', 'Kidnapping Angle']

export function CardBuilder({ roster, feuds = [], onCardUpdate }: CardBuilderProps) {
  const [segments, setSegments] = useState<BookedSegment[]>([
    { id: 'seg1', type: 'Promo', style: 'In-Ring Promo', talentIds: [] },
    { id: 'seg2', type: 'Match', style: '1v1', talentIds: [] },
    { id: 'seg3', type: 'Match', style: '1v1', talentIds: [] },
    { id: 'seg4', type: 'Match', style: '1v1', talentIds: [] }
  ])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  // Call onCardUpdate initially to set the empty card in parent state
  useEffect(() => {
    onCardUpdate(segments)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    
    if (over && active.id !== over.id) {
      setSegments((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id)
        const newIndex = items.findIndex((i) => i.id === over.id)
        const updated = arrayMove(items, oldIndex, newIndex)
        onCardUpdate(updated)
        return updated
      })
    }
  }

  const handleAddSegment = () => {
    if (segments.length >= 13) return
    const newId = `seg${Date.now()}`
    const updated = [...segments, { id: newId, type: 'Match' as SegmentType, style: '1v1' as SegmentStyle, talentIds: [] }]
    setSegments(updated)
    onCardUpdate(updated)
  }

  const handleRemoveSegment = (id: string) => {
    if (segments.length <= 4) return
    const updated = segments.filter(seg => seg.id !== id)
    setSegments(updated)
    onCardUpdate(updated)
  }

  const getIdsForFeud = (feud: Feud): string[] => {
    const ids: string[] = []
    const a = roster.find(t => t.name === feud.talentA)
    const b = roster.find(t => t.name === feud.talentB)
    if (a) ids.push(a.id)
    if (b) ids.push(b.id)
    return ids
  }

  const handleAutoBookSegment = (segId: string) => {
    if (feuds.length === 0) return
    // Pick a random feud
    // eslint-disable-next-line
    const feud = feuds[Math.floor(Math.random() * feuds.length)]
    const newIds = getIdsForFeud(feud)
    
    const updated = segments.map(seg => {
      if (seg.id === segId) {
        return { ...seg, talentIds: newIds }
      }
      return seg
    })
    setSegments(updated)
    onCardUpdate(updated)
  }

  const handleAutoBookCard = () => {
    const heatValues = { cold: 1, warm: 2, hot: 3, nuclear: 4 }
    const sortedFeuds = [...feuds].sort((a, b) => heatValues[b.heat] - heatValues[a.heat])
    
    const newSegments: BookedSegment[] = []
    const numSegments = 5
    const bookedTalent = new Set<string>()

    for (let i = 0; i < numSegments; i++) {
      const isMainEvent = i === numSegments - 1
      const segId = `seg${Date.now()}_${i}`
      
      let assignedFeud = null
      for (const f of sortedFeuds) {
        const ids = getIdsForFeud(f)
        if (ids.length > 0 && !ids.some(id => bookedTalent.has(id))) {
          assignedFeud = f
          ids.forEach(id => bookedTalent.add(id))
          break
        }
      }
      
      if (assignedFeud) {
         const ids = getIdsForFeud(assignedFeud)
         const type = isMainEvent ? 'Match' : 'Promo'
         newSegments.push({ id: segId, type, style: isMainEvent ? '1v1' : 'In-Ring Promo', talentIds: ids })
      } else {
         const unbooked = roster.filter(t => !bookedTalent.has(t.id) && (t.role === 'main-eventer' || t.role === 'champion' || t.role === 'midcard'))
         // Shuffle unbooked
         const shuffled = unbooked.sort(() => 0.5 - Math.random())
         const ids = shuffled.slice(0, 2).map(t => t.id)
         ids.forEach(id => bookedTalent.add(id))
         newSegments.push({ id: segId, type: 'Match', style: '1v1', talentIds: ids })
      }
    }
    
    setSegments(newSegments)
    onCardUpdate(newSegments)
  }

  const handleUpdateSegment = (id: string, field: keyof BookedSegment, value: string | string[]) => {
    const updated = segments.map(seg => {
      if (seg.id === id) {
        const newSeg = { ...seg, [field]: value }
        // reset style if type changes
        if (field === 'type') {
          if (value === 'Match') newSeg.style = '1v1'
          if (value === 'Promo') newSeg.style = 'In-Ring Promo'
          if (value === 'Backstage') newSeg.style = 'Backstage Brawl'
          if (value === 'Cinematic') newSeg.style = 'Limo Explosion'
        }
        return newSeg
      }
      return seg
    })
    setSegments(updated)
    onCardUpdate(updated)
  }

  const handleTalentToggle = (segId: string, talentId: string) => {
    const updated = segments.map(seg => {
      if (seg.id === segId) {
        const hasTalent = seg.talentIds.includes(talentId)
        let newIds = hasTalent 
          ? seg.talentIds.filter(id => id !== talentId)
          : [...seg.talentIds, talentId]
        
        // Max 4 people per segment to prevent UI explosion
        if (newIds.length > 4) {
          newIds = newIds.slice(1)
        }
        return { ...seg, talentIds: newIds }
      }
      return seg
    })
    setSegments(updated)
    onCardUpdate(updated)
  }

  const getStylesForType = (type: SegmentType) => {
    let styles = []
    switch (type) {
      case 'Match': styles = [...MATCH_STYLES]; break;
      case 'Promo': styles = [...PROMO_STYLES]; break;
      case 'Backstage': styles = [...BACKSTAGE_STYLES]; break;
      case 'Cinematic': styles = [...CINEMATIC_STYLES]; break;
    }

    if (type === 'Backstage' || type === 'Cinematic') {
      const hasNuclearFeud = feuds.some(f => f.heat === 'nuclear')
      if (hasNuclearFeud) {
        styles.push('House Invasion Angle')
      }
    }
    return styles
  }

  const totalProductionCost = segments.reduce((sum, seg) => sum + (SEGMENT_COSTS[seg.style] || 0), 0)

  return (
    <div className="bg-surface border border-border p-4 rounded-md h-full flex flex-col">
      <div className="flex justify-between items-center mb-4 border-b border-border/50 pb-2">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bebas text-gold">BOOKING SHEET</h2>
          {totalProductionCost > 0 && (
            <span className="text-xs font-mono text-red-400 bg-red-900/20 px-2 py-1 rounded border border-red-900/50">
              Est. Prod Cost: ${totalProductionCost.toFixed(2)}M
            </span>
          )}
        </div>
        <button 
          onClick={handleAutoBookCard}
          className="text-xs bg-gold/10 text-gold border border-gold/30 hover:bg-gold hover:text-black px-2 py-1 rounded transition-colors flex items-center gap-1 font-bold tracking-widest"
          title="Auto-book a 5 segment card based on feuds"
        >
          <span>⚡</span> AUTO-BOOK
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-thin">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={segments.map(s => s.id)} strategy={verticalListSortingStrategy}>
            {segments.map((segment, index) => {
              const styles = getStylesForType(segment.type)
              return (
                <SortableSegment
                  key={segment.id}
                  segment={segment}
                  index={index}
                  totalSegments={segments.length}
                  roster={roster}
                  styles={styles}
                  onUpdate={handleUpdateSegment}
                  onTalentToggle={handleTalentToggle}
                  onAutoBook={handleAutoBookSegment}
                  onRemove={handleRemoveSegment}
                />
              )
            })}
          </SortableContext>
        </DndContext>
      </div>
      
      <div className="mt-4 flex flex-col gap-2">
        {segments.length < 13 && (
          <button 
            onClick={handleAddSegment}
            className="w-full py-2 bg-background border border-dashed border-border hover:border-gold hover:text-gold text-gray-400 text-sm font-bold uppercase transition-colors"
          >
            + Add Segment ({segments.length}/13)
          </button>
        )}
        <div className="text-xs text-gray-500 italic text-center">
          * Book high heat talent and existing feuds to spike ratings.
        </div>
      </div>
    </div>
  )
}
