'use client'

import { useState, useEffect } from 'react'
import { User } from 'lucide-react'

interface WrestlerImageProps {
  name: string
  className?: string
}

// Simple in-memory cache for the session to prevent Wikipedia API spam
const imageCache = new Map<string, string>()

export function WrestlerImage({ name, className = '' }: WrestlerImageProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    
    async function fetchImage() {
      if (imageCache.has(name)) {
        setImageUrl(imageCache.get(name) as string)
        setLoading(false)
        return
      }

      try {
        // Query Wikipedia search API for the wrestler's page image
        const query = encodeURIComponent(`${name} professional wrestler`)
        const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${query}&gsrlimit=1&prop=pageimages&format=json&pithumbsize=200&origin=*`
        
        const res = await fetch(url)
        const data = await res.json()
        
        if (mounted && data.query && data.query.pages) {
          const pages = data.query.pages
          // Get the first page returned (should be the only one due to gsrlimit=1)
          const firstPageId = Object.keys(pages)[0]
          const thumb = pages[firstPageId]?.thumbnail?.source
          
          if (thumb) {
            imageCache.set(name, thumb)
            setImageUrl(thumb)
          } else {
            // Cache a blank string so we don't retry failed lookups
            imageCache.set(name, '')
          }
        } else {
          imageCache.set(name, '')
        }
      } catch (err) {
        console.error('Failed to fetch Wikipedia image for', name, err)
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }
    
    fetchImage()
    
    return () => {
      mounted = false
    }
  }, [name])

  return (
    <div className={`relative overflow-hidden bg-surface flex items-center justify-center ${className}`}>
      {/* Fallback avatar behind the image, visible while loading or if no image exists */}
      <div className={`absolute inset-0 flex items-center justify-center bg-background border border-border transition-opacity duration-300 ${imageUrl && !loading ? 'opacity-0' : 'opacity-100'}`}>
        <User className="w-1/2 h-1/2 text-secondary-text opacity-50" />
      </div>
      
      {/* Fetched Image */}
      {imageUrl && (
        <img 
          src={imageUrl} 
          alt={name} 
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}
          onLoad={() => setLoading(false)}
        />
      )}
    </div>
  )
}
