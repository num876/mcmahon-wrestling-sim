import { PhoneCall as PhoneIcon } from 'lucide-react'

interface PhoneCallProps {
  speaker: string
  line: string
}

export function PhoneCall({ speaker, line }: PhoneCallProps) {
  return (
    <div className="bg-background border border-border p-4 rounded-md my-4 flex items-start gap-4">
      <div className="bg-surface p-2 rounded-full border border-border mt-1">
        <PhoneIcon className="w-5 h-5 text-secondary-text" />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-widest text-secondary-text font-bold mb-1">
          Incoming Call: {speaker}
        </div>
        <div className="text-primary-text font-serif italic leading-relaxed text-sm">
          &quot;{line}&quot;
        </div>
      </div>
    </div>
  )
}
