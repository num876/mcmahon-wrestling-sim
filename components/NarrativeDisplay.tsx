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
          // If the speaker is someone likely on the phone (network, rival, etc), 
          // or just generally to showcase the UI, we could determine it here.
          // For simplicity, let's assume characters not in the room use PhoneCall, 
          // but we'll just style them as dialogue cards for now unless specified.
          const isPhoneCall = ['Ted Turner', 'Eric Bischoff', 'Network Exec', 'USA Network'].some(n => line.character.includes(n))
          
          if (isPhoneCall) {
            return <PhoneCall key={index} speaker={line.character} line={line.line} />
          }

          return (
            <div key={index} className="bg-surface/50 border-l-4 border-accent p-4 my-2">
              <span className="block text-xs uppercase font-bold text-secondary-text tracking-wider mb-1">
                {line.character}
              </span>
              <span className="text-primary-text italic font-serif">
                &quot;{line.line}&quot;
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
