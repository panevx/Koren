import { useNavigate } from 'react-router'
import { Flag, Ornamented } from '../components/Brand'
import { Icon } from '../components/Icon'
import { Button, Screen, useTitle } from '../components/ui'
import { LANGS } from '../i18n'
import { useT } from '../i18n/useT'
import { useSettings } from '../store/settings'

export function Welcome() {
  const t = useT()
  const navigate = useNavigate()
  const lang = useSettings((s) => s.lang)
  const setLang = useSettings((s) => s.setLang)
  useTitle()

  return (
    <Screen atmosphere={false} className="welcome-screen">
      <picture className="welcome-art">
        <source media="(orientation: landscape)" srcSet={`${import.meta.env.BASE_URL}img/welcome/nevsky-landscape.webp`} />
        <img src={`${import.meta.env.BASE_URL}img/welcome/nevsky-portrait.webp`} alt="" fetchPriority="high" />
      </picture>

      <div className="welcome-controls mat-paper flex flex-col gap-3 px-5 py-4 [container-type:inline-size]">
        <Ornamented>
          <p className="text-center text-lg leading-snug font-extrabold text-green-dark">{t('app.tagline')}</p>
        </Ornamented>

        <Button variant="primary" className="w-full py-3.5 text-[length:min(1.5rem,6.2vw,7.4cqw)] whitespace-nowrap" onClick={() => navigate('/age')}>
          <Icon name="play" />
          {t('welcome.start')}
        </Button>

        <div role="radiogroup" aria-label={t('lang.title')} className="well grid grid-cols-2 gap-1 rounded-full p-1.5">
          {LANGS.map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={lang === l}
              lang={l}
              onClick={() => setLang(l)}
              className={`tap press flex items-center justify-center gap-2 rounded-full px-3 font-extrabold whitespace-nowrap side:gap-1.5 side:px-2 side:text-[length:min(1rem,2.3vw)] ${
                lang === l ? 'nav-marker text-green-dark' : 'text-muted'
              }`}
            >
              <Flag lang={l} />
              {t(`lang.${l}`)}
            </button>
          ))}
        </div>
      </div>
    </Screen>
  )
}
