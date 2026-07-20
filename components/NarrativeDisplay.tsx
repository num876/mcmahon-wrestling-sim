import { PhoneCall } from './PhoneCall'

interface NarrativeDisplayProps {
  sceneTitle: string
  narrative?: string
  speakerLines?: { character: string; line: string }[]
}

export function NarrativeDisplay({ sceneTitle, narrative, speakerLines }: NarrativeDisplayProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="border-b border-border pb-4 mb-6">
        <h2 className="font-bebas text-4xl tracking-widest text-primary-text uppercase">
          {sceneTitle}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto pr-4 space-y-6 scrollbar-thin text-base leading-relaxed">
        {narrative && (
          <div className="text-primary-text font-serif text-lg">
            {narrative.split('\n\n').map((paragraph, i) => (
              <p key={i} className="mb-4">{paragraph}</p>
            ))}
          </div>
        )}

        {speakerLines && speakerLines.map((line, index) => {
          const isPhoneCall = ['Ted Turner', 'Eric Bischoff', 'Network Exec', 'USA Network'].some(n => line.character.includes(n))
          
          if (isPhoneCall) {
            return <PhoneCall key={index} speaker={line.character} line={line.line} />
          }

          // Get initials for avatar
          const initials = line.character.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()

          return (
            <div key={index} className="flex gap-4 items-start bg-surface/50 border-l-4 border-accent p-4 my-4 rounded-r-md">
              <div className="w-12 h-12 rounded-full bg-background border-2 border-accent flex items-center justify-center shrink-0 shadow-lg">
                <span className="font-bebas text-lg text-primary-text">{initials}</span>
              </div>
              <div className="flex-1">
                <span className="block text-xs uppercase font-bold text-secondary-text tracking-wider mb-1">
                  {line.character}
                </span>
                <span className="text-primary-text italic font-serif text-lg leading-relaxed">
                  &quot;{line.line}&quot;
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
