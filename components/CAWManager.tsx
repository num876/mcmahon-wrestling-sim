'use client'

import { useState, useEffect } from 'react'
import { Talent } from '@/types/game'
import { X, Plus, Trash2 } from 'lucide-react'

interface CAWManagerProps {
  onClose: () => void
}

export function CAWManager({ onClose }: CAWManagerProps) {
  const [caws, setCaws] = useState<Talent[]>([])
  
  const [name, setName] = useState('')
  const [role, setRole] = useState<'main-eventer' | 'midcard' | 'enhancement'>('midcard')
  const [heat, setHeat] = useState(50)
  
  useEffect(() => {
    const saved = localStorage.getItem('wwe-caws')
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCaws(JSON.parse(saved))
    }
  }, [])

  const handleSave = (newCaws: Talent[]) => {
    setCaws(newCaws)
    localStorage.setItem('wwe-caws', JSON.stringify(newCaws))
  }

  const handleAdd = () => {
    if (!name) return
    const newCaw: Talent = {
      id: `caw-${Date.now()}`,
      name,
      role,
      heat,
      loyalty: 80,
      contractExpiry: '36 months',
      salary: role === 'main-eventer' ? 5.0 : role === 'midcard' ? 1.0 : 0.2,
      status: 'midcard',
      workrate: 70,
      notes: []
    }
    handleSave([...caws, newCaw])
    setName('')
    setHeat(50)
  }

  const handleRemove = (id: string) => {
    handleSave(caws.filter(c => c.id !== id))
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-surface border border-border w-full max-w-2xl rounded-lg flex flex-col overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center p-4 border-b border-border/50 bg-background/50">
          <h2 className="font-bebas text-3xl text-gold tracking-wide">FANTASY DRAFT: CAW MANAGER</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded transition-colors text-secondary-text hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 flex flex-col md:flex-row gap-8">
          
          {/* Form */}
          <div className="w-full md:w-1/2 space-y-4">
            <h3 className="font-bebas text-xl text-primary-text mb-4">Create Custom Wrestler</h3>
            
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-secondary-text mb-1">Ring Name</label>
              <input 
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-background border border-border rounded p-2 text-primary-text"
                placeholder="e.g. Kenny Omega"
              />
            </div>
            
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-secondary-text mb-1">Card Position</label>
              <select 
                value={role}
                onChange={e => setRole(e.target.value as Talent['role'])}
                className="w-full bg-background border border-border rounded p-2 text-primary-text"
              >
                <option value="main-eventer">Main Eventer ($5.0M)</option>
                <option value="midcard">Mid-Carder ($1.0M)</option>
                <option value="enhancement">Jobber ($0.2M)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-secondary-text mb-1">Starting Heat: {heat}</label>
              <input 
                type="range" 
                min="10" max="100" 
                value={heat}
                onChange={e => setHeat(parseInt(e.target.value))}
                className="w-full accent-gold"
              />
            </div>
            
            <button 
              onClick={handleAdd}
              disabled={!name}
              className="w-full bg-gold text-black font-bebas text-xl py-2 rounded flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Plus size={18} /> Add To Draft Pool
            </button>
            <p className="text-xs font-serif italic text-secondary-text mt-2">
              CAWs in the draft pool will be automatically injected into ANY new Booking Mode era you start.
            </p>
          </div>

          {/* List */}
          <div className="w-full md:w-1/2 border-l border-border/50 pl-8 flex flex-col h-64 md:h-auto">
            <h3 className="font-bebas text-xl text-primary-text mb-4">Draft Pool ({caws.length})</h3>
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin">
              {caws.length === 0 ? (
                <div className="text-sm text-secondary-text italic text-center mt-8">No CAWs created yet.</div>
              ) : (
                caws.map(caw => (
                  <div key={caw.id} className="bg-background border border-border p-3 rounded flex justify-between items-center group">
                    <div>
                      <div className="font-bold text-sm text-primary-text">{caw.name}</div>
                      <div className="text-[10px] uppercase tracking-widest text-secondary-text">{caw.role.replace('-', ' ')} • Heat: {caw.heat}</div>
                    </div>
                    <button 
                      onClick={() => handleRemove(caw.id)}
                      className="text-secondary-text hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
