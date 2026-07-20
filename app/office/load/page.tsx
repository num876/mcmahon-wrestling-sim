'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { GameState } from '@/types/game'
import { Trash2, Play, Building2, Calendar, Trophy, AlertTriangle, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

interface SaveFile {
  id: string
  key: string
  state: GameState | null
  corrupted: boolean
  lastSaved: number
}

const ERA_LABELS: Record<string, string> = {
  'rock-n-wrestling': "Rock 'n' Wrestling (1984)",
  'new-generation': "New Generation (1993)",
  'attitude-era': "Attitude Era (1997)",
  'ruthless-aggression': "Ruthless Aggression (2002)",
  'tko-era': "The TKO Era (2026)"
}

export default function LoadOfficePage() {
  const router = useRouter()
  const [saves, setSaves] = useState<SaveFile[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Scan local storage for saves
    const foundSaves: SaveFile[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith('wwe-game-state-')) {
        const id = key.replace('wwe-game-state-', '')
        let state = null
        let corrupted = false
        let lastSaved = 0

        try {
          const raw = localStorage.getItem(key)
          if (raw) {
            state = JSON.parse(raw)
            if (!state || !state.eraId || !state.cashReserves) {
              corrupted = true
            }
          }
        } catch (e) {
          corrupted = true
        }

        // Try to parse timestamp from ID if possible for sorting
        if (id.startsWith('booking-')) {
          lastSaved = parseInt(id.replace('booking-', '')) || 0
        } else {
          // Legacy saves (like 'tko-era') go to the bottom
          lastSaved = 0 
        }

        foundSaves.push({ id, key, state, corrupted, lastSaved })
      }
    }
    
    // Sort newest first
    foundSaves.sort((a, b) => b.lastSaved - a.lastSaved)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSaves(foundSaves)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(false)
  }, [])

  const handleDelete = (key: string) => {
    if (confirm('Are you sure you want to delete this booking career? This cannot be undone.')) {
      localStorage.removeItem(key)
      setSaves(saves.filter(s => s.key !== key))
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center py-16 px-8 relative overflow-hidden mesh-bg">
      <div className="z-10 w-full max-w-4xl">
        
        <div className="flex items-center gap-4 mb-12">
          <Link href="/" className="text-secondary-text hover:text-primary-text transition-colors">
            <ArrowLeft size={24} />
          </Link>
          <div>
            <h1 className="font-bebas text-6xl text-primary-text tracking-wider text-glow">
              LOAD BOOKING CAREER
            </h1>
            <p className="text-secondary-text text-sm tracking-widest uppercase">Select a save file to resume running the company</p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          </div>
        ) : saves.length === 0 ? (
          <div className="bg-glass border border-border p-12 text-center rounded-lg">
            <Building2 className="w-16 h-16 mx-auto text-secondary-text mb-4 opacity-50" />
            <h3 className="text-xl text-primary-text font-bold mb-2">No Saved Booking Careers</h3>
            <p className="text-secondary-text mb-6">You don&apos;t have any active booking saves. Return to the main menu to start one.</p>
            <Link
              href="/"
              className="px-6 py-3 bg-accent hover:bg-accent/90 text-white font-bebas text-xl rounded inline-block shadow-[0_0_15px_rgba(201,39,45,0.3)] transition-colors"
            >
              RETURN TO MENU
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {saves.map((save) => (
                <motion.div
                  key={save.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`bg-glass border p-6 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all ${
                    save.corrupted ? 'border-red-500/50' : 'border-border hover:border-gold/30'
                  }`}
                >
                  {save.corrupted ? (
                    <div className="flex-1">
                      <div className="flex items-center gap-3 text-red-500 mb-2">
                        <AlertTriangle size={24} />
                        <h3 className="font-bebas text-2xl tracking-wide">Corrupted Save Data</h3>
                      </div>
                      <p className="text-sm text-secondary-text font-mono text-[10px]">ID: {save.id}</p>
                    </div>
                  ) : (
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Identity */}
                      <div className="flex items-center gap-3">
                        <Building2 className="text-gold w-8 h-8 opacity-70" />
                        <div>
                          <h3 className="font-bebas text-2xl text-primary-text tracking-wide text-glow-gold">
                            {ERA_LABELS[save.state?.eraId || ''] || save.state?.eraId}
                          </h3>
                          <p className="text-[10px] text-secondary-text uppercase tracking-wider">
                            Threat Level: {save.state?.wcwThreatLevel}
                          </p>
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="flex items-center gap-3 sm:border-l border-border/50 sm:pl-4">
                        <Calendar className="text-secondary-text w-6 h-6" />
                        <div>
                          <p className="font-bold text-sm text-primary-text">Turn {save.state?.turn}</p>
                          <p className="text-[10px] text-secondary-text uppercase tracking-wider">
                            Upcoming PPV: {save.state?.upcomingPPV?.name || 'None'}
                          </p>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-3 sm:border-l border-border/50 sm:pl-4">
                        <Trophy className="text-secondary-text w-6 h-6" />
                        <div>
                          <p className="font-bold text-sm text-primary-text text-green-400">
                            ${save.state?.cashReserves?.toFixed(1) || 0}M Bank
                          </p>
                          <p className="text-[10px] text-secondary-text uppercase tracking-wider">
                            {save.state?.feuds?.length || 0} Active Feuds
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-3 shrink-0">
                    {!save.corrupted && (
                      <button
                        onClick={() => router.push(`/office/${save.id}`)}
                        className="flex items-center gap-2 px-6 py-3 bg-white text-black hover:bg-gray-200 font-bebas text-xl rounded transition-colors"
                      >
                        <Play size={16} className="fill-black" /> RESUME
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(save.key)}
                      className="p-3 text-secondary-text hover:text-red-500 border border-transparent hover:border-red-500/30 hover:bg-red-500/10 rounded transition-all"
                      title="Delete Save"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </main>
  )
}
