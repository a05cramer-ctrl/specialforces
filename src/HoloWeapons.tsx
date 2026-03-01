import './HoloWeapons.css'

const WEAPONS = [
  // AR-15 / M4 rifle – side silhouette
  {
    id: 'rifle',
    viewBox: '0 0 220 60',
    path: `
      M8,38 L8,30 L14,30 L14,22 L30,22 L30,18 L90,18 L90,14 L100,14 L100,18
      L160,18 L165,16 L210,16 L212,18 L210,20 L165,20 L165,22 L160,22
      L155,28 L100,28 L100,30 L95,38 L80,38 L80,42 L60,42 L60,38 Z
      M30,18 L30,28 L38,28 L38,42 L50,42 L50,38 L45,38 L45,28 L50,28 L50,18 Z
      M14,38 L14,30 L8,30
    `,
    stroke: true,
  },
  // Crosshair / scope
  {
    id: 'crosshair',
    viewBox: '0 0 100 100',
    path: `
      M50,5 L50,20 M50,80 L50,95
      M5,50 L20,50 M80,50 L95,50
      M50,50 m-25,0 a25,25 0 1,0 50,0 a25,25 0 1,0 -50,0
      M50,50 m-15,0 a15,15 0 1,0 30,0 a15,15 0 1,0 -30,0
      M50,50 m-3,0 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0
    `,
    stroke: true,
  },
  // Grenade
  {
    id: 'grenade',
    viewBox: '0 0 60 90',
    path: `
      M22,10 L22,4 L38,4 L38,10
      M26,4 L26,0 L34,0 L34,4
      M20,10 Q14,10 14,22 L14,58 Q14,72 30,72 Q46,72 46,58 L46,22 Q46,10 40,10 Z
      M20,30 L40,30 M20,40 L40,40 M20,50 L40,50
    `,
    stroke: true,
  },
  // Dog tag
  {
    id: 'dogtag',
    viewBox: '0 0 60 80',
    path: `
      M10,10 Q10,4 30,4 Q50,4 50,10 L50,55 Q50,65 30,68 Q10,65 10,55 Z
      M30,4 L30,0
      M18,18 L42,18 M18,26 L42,26 M18,34 L38,34
    `,
    stroke: true,
  },
  // Bullet
  {
    id: 'bullet',
    viewBox: '0 0 30 80',
    path: `
      M15,5 Q24,5 24,20 L24,55 L6,55 L6,20 Q6,5 15,5 Z
      M6,55 L6,68 L24,68 L24,55
      M6,62 L24,62
    `,
    stroke: true,
  },
  // Second rifle (smaller, different angle)
  {
    id: 'rifle2',
    viewBox: '0 0 200 55',
    path: `
      M6,36 L6,28 L12,28 L12,20 L28,20 L28,16 L85,16 L85,12 L95,12 L95,16
      L150,16 L155,14 L196,14 L198,16 L196,18 L155,18 L155,20 L150,20
      L145,26 L95,26 L95,28 L90,36 L76,36 L76,40 L58,40 L58,36 Z
      M28,16 L28,26 L36,26 L36,40 L48,40 L48,36 L43,36 L43,26 L48,26 L48,16 Z
    `,
    stroke: true,
  },
]

type WeaponPlacement = {
  weapon: typeof WEAPONS[0]
  x: number
  y: number
  scale: number
  rotate: number
  delay: number
  duration: number
  color: string
}

const PLACEMENTS: WeaponPlacement[] = [
  { weapon: WEAPONS[0], x: 2,   y: 8,  scale: 1.1, rotate: 15,  delay: 0,    duration: 3.2, color: '#22c55e' },
  { weapon: WEAPONS[1], x: 82,  y: 5,  scale: 0.9, rotate: 0,   delay: 0.7,  duration: 2.8, color: '#06b6d4' },
  { weapon: WEAPONS[2], x: 55,  y: 60, scale: 0.8, rotate: -10, delay: 1.4,  duration: 4.1, color: '#22c55e' },
  { weapon: WEAPONS[3], x: 15,  y: 55, scale: 1.0, rotate: 8,   delay: 0.3,  duration: 3.6, color: '#06b6d4' },
  { weapon: WEAPONS[4], x: 70,  y: 20, scale: 0.9, rotate: -20, delay: 1.8,  duration: 2.5, color: '#a3e635' },
  { weapon: WEAPONS[5], x: 30,  y: 30, scale: 0.8, rotate: 5,   delay: 2.2,  duration: 3.9, color: '#22c55e' },
  { weapon: WEAPONS[1], x: 5,   y: 78, scale: 0.7, rotate: 30,  delay: 0.9,  duration: 2.3, color: '#06b6d4' },
  { weapon: WEAPONS[4], x: 88,  y: 70, scale: 1.1, rotate: 15,  delay: 1.1,  duration: 3.0, color: '#22c55e' },
  { weapon: WEAPONS[2], x: 92,  y: 35, scale: 0.75,rotate: -5,  delay: 2.6,  duration: 4.4, color: '#a3e635' },
  { weapon: WEAPONS[3], x: 44,  y: 82, scale: 0.9, rotate: -25, delay: 0.5,  duration: 3.3, color: '#06b6d4' },
]

export default function HoloWeapons() {
  return (
    <div className="holo-bg" aria-hidden>
      <div className="holo-scanlines" />
      {PLACEMENTS.map((p, i) => (
        <div
          key={i}
          className="holo-weapon"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            '--holo-color': p.color,
            '--holo-delay': `${p.delay}s`,
            '--holo-duration': `${p.duration}s`,
          } as React.CSSProperties}
        >
          <svg
            viewBox={p.weapon.viewBox}
            style={{
              width: `${80 * p.scale}px`,
              transform: `rotate(${p.rotate}deg)`,
            }}
            fill="none"
            stroke={p.color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d={p.weapon.path} />
          </svg>
        </div>
      ))}
    </div>
  )
}
