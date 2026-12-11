import { detailImage } from './detailImage'
import type { SceneId } from '../content/schema'
import { useT } from '../i18n/useT'
import { bouncy, m } from '../motion'
import { useAge, useProfiles } from '../store/profiles'
import { PLAYABLE_LEVELS, LEVEL_DEFAULT_AGE, ageToLevel, type Level } from '../theme/levels'
import { MODE_ART } from '../world'
import { img } from './Brand'
import { fitWords } from './fit'
import { Icon } from './Icon'
import { SceneBackdrop } from './Scene'
import { LevelIcon } from './SectionIcon'

const WORLD: Record<Level, { scene: SceneId; pedestal: string }> = {
  small: { scene: 'meadow', pedestal: 'tint-gold' },
  young: { scene: 'mountain', pedestal: 'tint-sky' },
  guard: { scene: 'castle', pedestal: 'tint-coral' },
}

/** No exact-age slider here any more: picking a world stores its midpoint age
    (8 for 7–10, 12 for 11–14) — the missions only differ by level, so the exact
    year changed nothing on this screen, and the ruler made the page taller than
    the phone, so the sticky "Next" bar covered it. The exact age stays editable
    in "За родители" (Parents → profile form). */
export function AgePicker() {
  const t = useT()
  const age = useAge()
  const setAge = useProfiles((s) => s.setAge)
  const current = ageToLevel(age)

  return (
    <div role="radiogroup" aria-label={t('age.subtitle')} className="grid gap-3 wide:grid-cols-2 wide:gap-5">
      {PLAYABLE_LEVELS.map((level) => (
        <ModeWorld key={level} level={level} selected={level === current} onPick={() => setAge(LEVEL_DEFAULT_AGE[level])} />
      ))}
    </div>
  )
}

function ModeWorld({ level, selected, onPick }: { level: Level; selected: boolean; onPick: () => void }) {
  const t = useT()
  const art = MODE_ART[level]
  const world = WORLD[level]
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={() => {
        if (!selected) onPick()
      }}
      className={`lift group relative isolate flex min-h-[min(7.25rem,31vw)] overflow-hidden rounded-[1.75rem] text-left transition-[transform,box-shadow] wide:min-h-0 wide:flex-col ${
        selected ? 'outline-[3px] outline-offset-[3px] outline-green-dark [box-shadow:var(--elev-4)]' : '[box-shadow:var(--elev-2)]'
      }`}
    >
      {/* the world: a code-drawn landscape (0 KB). Not chosen → a little quieter (never dimmer text: the text is on paper). */}
      <SceneBackdrop scene={world.scene} quiet className={`absolute inset-0 -z-10 size-full transition-[filter] duration-500 ${selected ? '' : 'saturate-[0.7]'}`} />
      <span className="rim-over pointer-events-none absolute inset-0 rounded-[inherit]" aria-hidden="true" />

      {/* The picture: the far object, the emblem on its pedestal, the hero standing on the grass. */}
      <span className="relative order-2 w-[40%] shrink-0 wide:order-1 wide:h-[clamp(8.5rem,22vh,15rem)] wide:w-full" aria-hidden="true">
        <img
          src={img(art.far)} {...detailImage(art.far, '(min-width: 1024px) 145px, 64px')}
          alt=""
          className={`absolute object-contain opacity-90 ${
            level === 'guard' ? 'top-[14%] right-[8%] w-[40%]' : level === 'young' ? 'top-[6%] right-[6%] w-[24%] anim-float' : 'top-[10%] right-[10%] w-[20%] anim-float'
          }`}
        />
        <span className={`pedestal absolute bottom-[9%] left-[4%] h-[11%] w-[34%] ${world.pedestal}`} />
        <LevelIcon level={level} className="pop-3d absolute bottom-[13%] left-[6%] w-[30%]" />
        <span className="ground absolute bottom-[3%] left-[52%] h-[9%] w-[44%] -translate-x-1/2" />
        <img
          src={img(art.hero)} {...detailImage(art.hero, '(min-width: 1024px) 165px, min(35vw, 130px)')}
          alt=""
          decoding="async"
          className={`pop-3d absolute bottom-[5%] left-[52%] h-[88%] w-[96%] -translate-x-1/2 object-contain object-bottom transition-transform duration-500 ease-[var(--ease-spring)] ${
            selected ? 'scale-105' : 'scale-95'
          }`}
        />
      </span>

      {/* The plaque: what this world is called and what awaits there. */}
      <span className="mat-paper edge-light relative order-1 m-2 mr-0 flex min-w-0 flex-1 flex-col justify-center gap-0.5 rounded-[1.25rem] px-3.5 py-2.5 [container-type:inline-size] wide:order-2 wide:m-3 wide:mt-0 wide:flex-none">
        <span className="flex items-center justify-between gap-2">
          <span className="text-eyebrow min-w-0 text-muted">{t(`level.${level}.range`)}</span>
          {/* the radio dot: a recess, or a satin green coin with the tick */}
          <span className="grid size-7 shrink-0 place-items-center" aria-hidden="true">
            {selected ? (
              <m.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={bouncy} className="btn-satin tint-green grid size-7 place-items-center rounded-full text-white">
                <Icon name="check" width="1em" height="1em" />
              </m.span>
            ) : (
              <span className="well size-6 rounded-full" />
            )}
          </span>
        </span>
        {/* sized by its longest word against the plaque: „пътешественици“ must not break on a 320 px phone.
            The name is given room for 2 lines on phones (wide screens stretch the grid row, so no room is needed there),
            so a 1-line name in one language does not make its card shorter than the other. */}
        <span className="text-heading min-h-[2.3em] wide:min-h-0" style={fitWords(t(`level.${level}.name`), 'min(1.25rem, 5.4vw)', 0.7)}>
          {t(`level.${level}.name`)}
        </span>
        {/* Always show the description, and reserve room for 3 lines on phones (2 on wide screens):
            it used to be hidden on the unselected card, so switching age groups made one card grow
            and the other shrink. */}
        <span className="text-meta mt-0.5 min-h-[3.75em] text-muted hyphens-manual wide:min-h-[2.5em]" data-fit-label>{t(`level.${level}.about`)}</span>
      </span>
    </button>
  )
}
