'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

// Add or remove logos here — the animation adapts to the count automatically
const logos = [
  { name: 'Microsoft Azure', src: '/assets/OIP.webp' },
  { name: 'Docker', src: '/assets/Docker.png' },
  { name: 'Kubernetes', src: '/assets/Kubernetes_logo.svg.webp' },
  { name: 'MySQL', src: '/assets/Mysql.png' },
  { name: 'Android', src: '/assets/Android.svg' },
  { name: 'Android Studio', src: '/assets/Andriud studio.webp' },
  { name: 'iOS', src: '/assets/IOS.svg' },
] as const

const TILE = 44 // px — tile width/height
const HOLD_MS = 1800 // how long each logo stays in view
const SLIDE_MS = 600 // how long the slide to the next logo takes

export default function TechLogoSlider() {
  const trackRef = useRef<HTMLDivElement>(null)

  // Step through every logo, then land on the cloned first logo and loop — seamless and endless
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const n = logos.length
    const step = HOLD_MS + SLIDE_MS
    const total = n * step
    const keyframes: Keyframe[] = []

    for (let i = 0; i < n; i++) {
      const x = `translateX(${-i * TILE}px)`
      keyframes.push({ transform: x, offset: (i * step) / total })
      keyframes.push({
        transform: x,
        offset: (i * step + HOLD_MS) / total,
        easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
      })
    }
    keyframes.push({ transform: `translateX(${-n * TILE}px)`, offset: 1 })

    const animation = track.animate(keyframes, {
      duration: total,
      iterations: Infinity,
    })
    return () => animation.cancel()
  }, [])

  return (
    <div
      role="img"
      aria-label={`Technologies I work with: ${logos.map((l) => l.name).join(', ')}`}
      className="relative overflow-hidden rounded-lg bg-white ring-1 ring-slate-700 shadow-[0_0_18px_rgba(34,211,238,0.25)] shrink-0"
      style={{ width: TILE, height: TILE }}
    >
      <div ref={trackRef} className="flex h-full will-change-transform">
        {[...logos, logos[0]].map(({ name, src }, i) => (
          <div
            key={i}
            className="flex items-center justify-center shrink-0 p-1.5"
            style={{ width: TILE, height: TILE }}
            title={name}
          >
            <Image
              src={src}
              alt=""
              width={TILE}
              height={TILE}
              className="max-w-full max-h-full w-auto h-auto object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
