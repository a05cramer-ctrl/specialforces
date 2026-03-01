import { useEffect, useRef } from 'react'

export default function ScrollTank() {
  const tankRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (!trackRef.current || !tankRef.current) return

      const rect = trackRef.current.getBoundingClientRect()
      const viewportH = window.innerHeight

      // progress goes 0 → 1 as the strip enters from bottom to when it exits at top
      const totalTravel = viewportH + rect.height
      const travelled = viewportH - rect.top
      const progress = Math.min(1, Math.max(0, travelled / totalTravel))

      const x = -25 + progress * 150   // enters from just left of screen, exits right
      tankRef.current.style.transform = `translateX(${x}vw)`
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="tank-track" ref={trackRef}>
      <div className="tank-wrap" ref={tankRef}>
        <svg
          className="tank-svg"
          viewBox="0 0 260 110"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* treads */}
          <rect x="10" y="72" width="230" height="30" rx="15" fill="#2d4a1e" />
          {/* tread segments */}
          {[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i => (
            <rect
              key={i}
              x={16 + i * 16}
              y="74"
              width="12"
              height="26"
              rx="4"
              fill="#1a2e10"
              className="tread-seg"
              style={{ animationDelay: `${i * -0.12}s` }}
            />
          ))}
          {/* wheels */}
          {[30,60,95,130,165,200].map((cx, i) => (
            <circle key={i} cx={cx} cy="87" r="11" fill="#1a2e10" stroke="#3a5c28" strokeWidth="2.5" />
          ))}
          {/* hull */}
          <rect x="20" y="46" width="205" height="30" rx="6" fill="#3a5c28" />
          {/* turret base */}
          <ellipse cx="118" cy="48" rx="56" ry="16" fill="#2d4a1e" />
          {/* turret top */}
          <rect x="76" y="20" width="84" height="30" rx="9" fill="#2d4a1e" />
          {/* barrel */}
          <rect x="156" y="28" width="88" height="11" rx="5" fill="#1a2e10" />
          {/* barrel highlight */}
          <rect x="158" y="29" width="84" height="4" rx="2" fill="#2d4a1e" opacity="0.6" />
          {/* hatch */}
          <ellipse cx="106" cy="22" rx="16" ry="8" fill="#3a5c28" stroke="#22c55e" strokeWidth="2" />
          {/* hatch bolt */}
          <circle cx="106" cy="22" r="3" fill="#22c55e" opacity="0.9" />
          {/* barrel glow */}
          <circle cx="243" cy="33" r="5" fill="#22c55e" opacity="0.9" className="barrel-glow" />
          {/* SF label */}
          <text x="100" y="62" fontSize="14" fill="#22c55e" textAnchor="middle" fontWeight="bold" fontFamily="Impact, Arial Black, sans-serif">SF</text>
        </svg>
        {/* dust cloud */}
        <div className="tank-dust" />
      </div>
    </div>
  )
}
