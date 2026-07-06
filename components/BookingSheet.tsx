import { BookingItem } from '@/types/game'
import { Check, X } from 'lucide-react'

interface BookingSheetProps {
  items: BookingItem[]
  onToggleApproval?: (id: string) => void
}

export function BookingSheet({ items, onToggleApproval }: BookingSheetProps) {
  return (
    <div className="bg-[#f4efe1] text-background p-6 rounded-sm shadow-md font-mono relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <span className="text-6xl font-bebas transform rotate-12 inline-block">RAW SHEET</span>
      </div>
      
      <div className="border-b-2 border-background/20 pb-4 mb-4 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bebas tracking-wider uppercase">Internal Booking Doc</h2>
          <p className="text-xs uppercase font-bold tracking-widest text-background/60">Eyes only - Titan Towers</p>
        </div>
      </div>

      <div className="space-y-4 relative z-10">
        {items.map((item, index) => (
          <div key={item.id} className="flex gap-4 items-start border-b border-background/10 pb-4">
            <div className="text-xs font-bold w-16 pt-1 shrink-0 text-background/50">
              [ITEM {index + 1}]
            </div>
            
            <div className="flex-1">
              <span className="inline-block px-2 py-0.5 bg-background text-[#f4efe1] text-[10px] font-bold uppercase rounded-sm mb-1 mr-2">
                {item.type}
              </span>
              <p className="text-sm font-medium leading-snug">{item.description}</p>
            </div>

            <div className="shrink-0 flex gap-2">
              <button
                onClick={() => onToggleApproval?.(item.id)}
                className={`w-10 h-10 border-2 rounded flex items-center justify-center transition-all ${
                  item.approved === true 
                    ? 'border-green-600 text-green-600 bg-green-50 rotate-[-5deg] scale-110 shadow-sm' 
                    : 'border-background/20 text-background/20 hover:border-green-600/50 hover:text-green-600/50'
                }`}
                title="Approve"
              >
                <Check className="w-6 h-6" strokeWidth={3} />
              </button>
              
              <button
                onClick={() => onToggleApproval?.(item.id)}
                className={`w-10 h-10 border-2 rounded flex items-center justify-center transition-all ${
                  item.approved === false 
                    ? 'border-red-600 text-red-600 bg-red-50 rotate-[5deg] scale-110 shadow-sm' 
                    : 'border-background/20 text-background/20 hover:border-red-600/50 hover:text-red-600/50'
                }`}
                title="Reject"
              >
                <X className="w-6 h-6" strokeWidth={3} />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t-2 border-background/20 flex justify-between text-xs font-bold text-background/40 uppercase">
        <span>Form 104-B</span>
        <span>Confidential</span>
      </div>
    </div>
  )
}
