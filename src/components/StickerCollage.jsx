import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

const c = {
  lime: '#d3e137',
  red: '#e8321f',
  pink: '#ff9fc0',
  orange: '#f47a38',
  green: '#0f8f52',
  brat: '#8ace00',
  yellow: '#ffd93b',
  blue: '#2110b0',
  ink: '#111',
  cream: '#fff8ec',
}

/* ── Shapes, all centred on 0,0 ── */

// Spiky star with n points
function burst(n, outer, inner) {
  return (
    Array.from({ length: n * 2 }, (_, i) => {
      const r = i % 2 ? inner : outer
      const a = (Math.PI * i) / n - Math.PI / 2
      return `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`
    }).join('') + 'Z'
  )
}

// Flower-like edge with n round petals
function scallop(n, r) {
  const point = (i) => {
    const a = (2 * Math.PI * i) / n
    return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`
  }
  const petal = (r * Math.sin(Math.PI / n) * 1.05).toFixed(2)
  let d = `M${point(0)}`
  for (let i = 1; i <= n; i++) d += `A${petal} ${petal} 0 0 1 ${point(i)}`
  return d + 'Z'
}

const SPARKLE = 'M0-46C5-14 14-5 46 0C14 5 5 14 0 46C-5 14-14 5-46 0C-14-5-5-14 0-46Z'

// White die-cut edge around a sticker
const cut = { stroke: '#fff', strokeWidth: 7, strokeLinejoin: 'round', paintOrder: 'stroke' }

function Label({ children, ...props }) {
  return (
    <text textAnchor="middle" dominantBaseline="central" fontWeight="600" {...props}>
      {children}
    </text>
  )
}

/* ── Stickers ──
   box: the drawing's viewBox. at: left, top and width on a 100 × 160 page. */
const stickers = [
  {
    name: 'Writing',
    box: '-60 -36 120 72',
    at: [5, 5, 36],
    tilt: -8,
    art: (
      <>
        <path
          d="M-55-31H-9A9 9 0 0 0 9-31H55V31H9A9 9 0 0 0-9 31H-55Z"
          fill={c.lime}
        />
        <path d="M-49-25H-14A15 15 0 0 0 14-25H49V25H14A15 15 0 0 0-14 25H-49Z" fill="none" stroke={c.blue} />
        <Label y="-3" fontSize="19" fill={c.blue}>
          Writing
        </Label>
        <path
          d="M-32 14q4-7 8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0"
          fill="none"
          stroke={c.blue}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    name: 'Books',
    box: '-54 -54 108 108',
    at: [63, 2, 33],
    tilt: 10,
    art: (
      <>
        <circle r="49" fill={c.orange} {...cut} />
        <path id="books-ring" d="M0 34A34 34 0 1 1 .01 34" fill="none" />
        <text fontSize="13" fontWeight="600" fill={c.ink}>
          <textPath href="#books-ring" textLength="208">
            BOOKS ✶ BOOKS ✶ BOOKS ✶
          </textPath>
        </text>
        <g stroke={c.ink} strokeWidth="1.4">
          <rect x="-20" y="8" width="40" height="9" rx="1.5" fill={c.blue} />
          <rect x="-16" y="-1" width="35" height="9" rx="1.5" fill={c.pink} />
          <rect x="-19" y="-10" width="33" height="9" rx="1.5" fill={c.lime} />
        </g>
      </>
    ),
  },
  {
    name: 'Claude',
    box: '-58 -58 116 116',
    at: [33, 21, 34],
    tilt: -12,
    art: (
      <>
        <path d={scallop(10, 44)} fill="#d97757" {...cut} />
        <Label fontFamily="var(--font-serif)" fontWeight="400" fontSize="28" fill={c.cream}>
          Claude
        </Label>
      </>
    ),
  },
  {
    name: 'Figma',
    box: '-64 -36 128 72',
    at: [65, 38, 34],
    tilt: -12,
    art: (
      <>
        <ellipse rx="58" ry="30" fill={c.ink} {...cut} />
        <g transform="translate(-44 -18) scale(.6)">
          <path d="M20 0H10a10 10 0 0 0 0 20h10Z" fill="#f24e1e" />
          <path d="M20 0h10a10 10 0 0 1 0 20H20Z" fill="#ff7262" />
          <path d="M20 20H10a10 10 0 0 0 0 20h10Z" fill="#a259ff" />
          <circle cx="30" cy="30" r="10" fill="#1abcfe" />
          <path d="M20 40H10a10 10 0 1 0 10 10Z" fill="#0acf83" />
        </g>
        <Label x="17" fontSize="21" fill="#fff">
          Figma
        </Label>
      </>
    ),
  },
  {
    name: 'Brazil',
    box: '-64 -42 128 84',
    at: [2, 37, 36],
    tilt: 8,
    art: (
      <>
        <ellipse rx="58" ry="36" fill={c.green} {...cut} />
        <path d="M-49 0L0-29L49 0L0 29Z" fill={c.yellow} />
        <Label fontSize="20" fill={c.blue}>
          Brazil
        </Label>
      </>
    ),
  },
  {
    name: 'Barcelona',
    box: '-60 -60 120 120',
    at: [18, 61, 44],
    tilt: -10,
    art: (
      <>
        <path d={burst(16, 54, 43)} fill={c.red} {...cut} />
        <Label fontSize="15.5" fill={c.yellow}>
          Barcelona
        </Label>
      </>
    ),
  },
  {
    name: 'Photoshop',
    box: '-34 -34 68 68',
    at: [74, 62, 20],
    tilt: 9,
    art: (
      <>
        <rect x="-29" y="-29" width="58" height="58" rx="12" fill="#001e36" {...cut} />
        <Label fontSize="30" fill="#31a8ff">
          Ps
        </Label>
      </>
    ),
  },
  {
    name: 'Coffee',
    box: '-54 -54 108 108',
    at: [69, 87, 29],
    tilt: 8,
    art: (
      <>
        <circle r="48" fill={c.pink} {...cut} />
        <circle r="42" fill="none" stroke={c.red} />
        <g fill="none" stroke={c.red} strokeWidth="4" strokeLinecap="round">
          <path d="M-7-30q-5 5 0 10M5-30q-5 5 0 10" strokeWidth="3" />
          <path d="M17-9h5a7 7 0 0 1 0 14h-6" />
        </g>
        <path d="M-19-14H17V0A13 13 0 0 1 4 13H-6A13 13 0 0 1-19 0Z" fill={c.red} />
        <Label y="26" fontSize="14" fill={c.red}>
          Coffee
        </Label>
      </>
    ),
  },
  {
    name: 'VS Code',
    box: '-68 -26 136 52',
    at: [16, 102, 42],
    tilt: -5,
    art: (
      <>
        <rect x="-63" y="-21" width="126" height="42" rx="12" fill="#0a6fc2" {...cut} />
        <Label fontSize="20" fill="#fff">
          {'</> VS Code'}
        </Label>
      </>
    ),
  },
  {
    name: 'Brat by Charli XCX on vinyl',
    box: '-54 -54 150 108',
    at: [2, 117, 46],
    tilt: -7,
    art: (
      <>
        <circle cx="44" r="46" fill={c.ink} />
        <g fill="none" stroke="#4a4a4a">
          <circle cx="44" r="40" />
          <circle cx="44" r="34" />
          <circle cx="44" r="28" />
        </g>
        <circle cx="44" r="16" fill={c.brat} />
        <circle cx="44" r="2.5" fill="#fff" />
        <rect x="-50" y="-50" width="84" height="100" rx="2" fill={c.brat} />
        {/* narrow and slightly out of focus, like the record's own lettering */}
        <Label
          transform="translate(-8 0) scale(.82 1)"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="400"
          fontSize="34"
          fill={c.ink}
          style={{ filter: 'blur(.5px)' }}
        >
          brat
        </Label>
      </>
    ),
  },
  {
    name: 'Substack',
    box: '-34 -34 68 68',
    at: [55, 119, 20],
    tilt: 7,
    art: (
      <>
        <rect x="-29" y="-29" width="58" height="58" rx="12" fill="#ff6719" {...cut} />
        <path d="M-15-18h30v5h-30ZM-15-9h30v5h-30ZM-15 0h30v19L0 10.5L-15 19Z" fill="#fff" />
      </>
    ),
  },
  {
    name: 'YouTube',
    box: '-44 -33 88 66',
    at: [69, 137, 27],
    tilt: -7,
    art: (
      <>
        <rect x="-39" y="-28" width="78" height="56" rx="15" fill="#f00" {...cut} />
        <path d="M-9-14L15 0L-9 14Z" fill="#fff" />
      </>
    ),
  },
  {
    box: '-54 -54 108 108',
    at: [47, 6, 13],
    tilt: 8,
    art: <path d={SPARKLE} fill={c.blue} {...cut} strokeWidth="14" />,
  },
  {
    box: '-54 -54 108 108',
    at: [50, 143, 13],
    tilt: -8,
    art: <path d={burst(8, 44, 20)} fill={c.green} {...cut} strokeWidth="14" />,
  },
]

// With a mouse the stickers can be moved around; on touch that would block scrolling.
const canDrag = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

function StickerCollage() {
  const area = useRef(null)
  const [drag] = useState(canDrag)

  return (
    <ul className="collage" ref={area} aria-label="Things I use and love">
      {stickers.map(({ name, box, art, at, tilt }, i) => (
        <motion.li
          key={name ?? `shape-${i}`}
          className={`sticker${drag ? ' sticker--drag' : ''}`}
          aria-hidden={name ? undefined : true}
          style={{
            '--x': `${at[0]}%`,
            '--y': `${at[1] / 1.6}%`,
            '--w': `${at[2]}%`,
            rotate: tilt,
          }}
          drag={drag}
          dragConstraints={area}
          dragElastic={0.1}
          dragMomentum={false}
          whileHover={drag ? { scale: 1.06 } : undefined}
          whileDrag={{ scale: 1.1, zIndex: 5 }}
        >
          <svg viewBox={box} role={name ? 'img' : undefined} aria-label={name}>
            {art}
          </svg>
        </motion.li>
      ))}
    </ul>
  )
}

export default StickerCollage
