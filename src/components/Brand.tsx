import { detailImage } from './detailImage'
import { useState, type ReactNode } from 'react'
import { useT } from '../i18n/useT'
import { ART } from '../world'

/** Official KOREN lion logo. `lg` = main lockup, `sm` = compact for headers. */
export function Logo({ size = 'lg', className = '' }: { size?: 'sm' | 'lg'; className?: string }) {
  const t = useT()
  const [compactFallback, setCompactFallback] = useState(false)
  return size === 'lg' && !compactFallback ? (
    <picture>
      <source media="(max-aspect-ratio: 9/16)" srcSet={img('logo/lion-portrait-9x16.webp')} />
      <source media="(orientation: portrait)" srcSet={img('logo/lion-portrait-3x4.webp')} />
      <source media="(min-aspect-ratio: 2/1)" srcSet={img('logo/lion-banner.webp')} />
      <source media="(min-aspect-ratio: 3/2)" srcSet={img('logo/lion-horizontal-16x9.webp')} />
      <img src={img('logo/lion-landscape-4x3.webp')} onError={() => setCompactFallback(true)} alt={t('app.name')} className={`mx-auto h-24 w-auto max-w-full rounded-lg object-contain side:h-16 ${className}`} />
    </picture>
  ) : (
    <img src={img('logo/lion-icon.webp')} alt={t('app.name')} width={1330} height={1297} className={`h-10 w-auto select-none ${className}`} />
  )
}

/**
 * Toy-like backdrop: sky, a sun, drifting clouds, rounded hills and a small fortress.
 * Pure vector in the KOREN palette — sharp on every screen and costs no download.
 * `castle={false}` where Koren and Raya stand on the right: the fortress would peek out between their legs.
 */
export function Scenery({ className = '', castle = true, landscape = false }: { className?: string; castle?: boolean; landscape?: boolean }) {
  if (landscape) {
    return (
      <div className={`overflow-hidden bg-sky-soft ${className}`} aria-hidden="true">
        <img
          src={img(ART.hills)} {...detailImage(ART.hills, '100vw')}
          alt=""
          width={960}
          height={640}
          className="absolute inset-0 size-full object-cover object-[50%_65%]"
          fetchPriority="high"
        />
      </div>
    )
  }

  return (
    <div className={`overflow-hidden bg-gradient-to-b from-sky to-sky-soft ${className}`} aria-hidden="true">
      {/* sun with a soft halo */}
      <div className="absolute top-[9%] right-[9%] aspect-square w-[16%] min-w-12 rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFE9A3,#FFD35A_55%,#F2BE2E)] shadow-[0_0_0_10px_rgb(255_211_90/0.35),0_0_0_22px_rgb(255_211_90/0.18)]" />
      {/* clouds */}
      <svg viewBox="0 0 400 120" className="anim-drift absolute top-[6%] left-0 w-full" focusable="false">
        <g fill="#fff">
          <path d="M36 54a14 14 0 0 1 14-14 18 18 0 0 1 34-4 15 15 0 0 1 22 13 12 12 0 0 1-2 24H44a12 12 0 0 1-8-19Z" opacity=".95" />
          <path d="M216 86a10 10 0 0 1 10-10 13 13 0 0 1 25-3 11 11 0 0 1 16 10 9 9 0 0 1-2 17h-42a9 9 0 0 1-7-14Z" opacity=".8" />
        </g>
      </svg>
      {/* hills + fortress — shaded from the top-left like the 3D figures standing on them */}
      <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[58%] w-full" focusable="false">
        <defs>
          <radialGradient id="hill-far" cx="35%" cy="0%" r="90%">
            <stop offset="0" stopColor="#B4E6C5" />
            <stop offset="1" stopColor="#7CCB98" />
          </radialGradient>
          <radialGradient id="hill-mid" cx="30%" cy="0%" r="95%">
            <stop offset="0" stopColor="#5CC48C" />
            <stop offset="1" stopColor="#2F9F66" />
          </radialGradient>
          <radialGradient id="hill-near" cx="40%" cy="0%" r="100%">
            <stop offset="0" stopColor="#22A463" />
            <stop offset="1" stopColor="#0E7A45" />
          </radialGradient>
        </defs>
        <ellipse cx="320" cy="150" rx="210" ry="96" fill="url(#hill-far)" />
        {castle && (
        <g transform="translate(286 34)">
          <path d="M3 42c8 3 24 3 32 0" stroke="#000" strokeOpacity=".12" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M0 40V14h7v6h8v-6h8v6h8v-6h7v26Z" fill="#FFF7E3" />
          <path d="M31 14h7v26h-7Z" fill="#EADCB8" />
          <path d="M12 40V28a7 7 0 0 1 14 0v12Z" fill="#E2AB1E" />
          <path d="M19 14V-6" stroke="#4A1410" strokeWidth="2" strokeLinecap="round" />
          <path d="M19-6h14l-4 5 4 5H19Z" fill="#FF655C" />
        </g>
        )}
        <ellipse cx="70" cy="158" rx="230" ry="92" fill="url(#hill-mid)" />
        <ellipse cx="250" cy="176" rx="280" ry="84" fill="url(#hill-near)" />
      </svg>
    </div>
  )
}

/** Корен or Рая, full body, waving (design/characters/v2/*_wave.png, 240 px wide). */
export function HeroFigure({ hero, className = '' }: { hero: Hero; className?: string }) {
  return (
    <img
      src={img(`heroes/${hero}-wave.webp`)}
      alt=""
      width={240}
      height={hero === 'koren' ? 507 : 502}
      className={`pop-3d w-auto select-none ${className}`}
      fetchPriority="high"
      draggable={false}
    />
  )
}

export function Flag({ lang, className = 'w-7 h-5' }: { lang: 'bg' | 'en'; className?: string }) {
  if (lang === 'bg') {
    return (
      <svg viewBox="0 0 30 18" className={`${className} rounded-[3px] shadow-sm`} aria-hidden="true" focusable="false">
        <rect width="30" height="6" fill="#fff" />
        <rect y="6" width="30" height="6" fill="#00966E" />
        <rect y="12" width="30" height="6" fill="#D62612" />
        <rect width="30" height="18" fill="none" stroke="#0002" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 60 36" className={`${className} rounded-[3px] shadow-sm`} aria-hidden="true" focusable="false">
      <rect width="60" height="36" fill="#012169" />
      <path d="M0 0l60 36M60 0 0 36" stroke="#fff" strokeWidth="7" />
      <path d="M0 0l60 36M60 0 0 36" stroke="#C8102E" strokeWidth="2.5" />
      <path d="M30 0v36M0 18h60" stroke="#fff" strokeWidth="11" />
      <path d="M30 0v36M0 18h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  )
}

/** URL of a file in public/img, respecting the GitHub Pages base path. */
export const img = (path: string) => `${import.meta.env.BASE_URL}img/${path}`

export type Hero = 'koren' | 'raya'
export type Mood = 'joy' | 'thoughtful' | 'surprise' | 'determination' | 'laughter'

/** Round portrait of a hero. Decorative: the speech text next to it carries the meaning. */
export function Avatar({ hero, mood, className = 'size-14' }: { hero: Hero; mood: Mood; className?: string }) {
  return (
    <img
      src={img(`heroes/${hero}-${mood}.webp`)}
      alt=""
      width={192}
      height={192}
      className={`edge-light relative shrink-0 rounded-full mat-paper object-cover ring-[3px] ring-white ${className}`}
      decoding="async"
    />
  )
}

/** Embroidery ornaments (design/characters/42, 43) around a line of text. */
export function Ornamented({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <img src={img('ornaments/left.webp')} alt="" width={56} height={57} className="size-5 shrink-0" />
      {children}
      <img src={img('ornaments/right.webp')} alt="" width={56} height={56} className="size-5 shrink-0" />
    </div>
  )
}
