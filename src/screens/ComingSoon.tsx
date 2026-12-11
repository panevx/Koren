import { Navigate, useNavigate, useParams } from 'react-router'
import { Avatar } from '../components/Brand'
import { SectionIcon } from '../components/SectionIcon'
import { Icon } from '../components/Icon'
import { Button, Screen, TopBar } from '../components/ui'
import { useT } from '../i18n/useT'
import { sectionById, type SectionId } from '../sections'

/**
 * Placeholder for sections that are not built yet. `section` is fixed for
 * /map, /missions, /collection; /topic/:id reads it from the URL.
 */
export function ComingSoon({ section }: { section?: SectionId }) {
  const t = useT()
  const navigate = useNavigate()
  const params = useParams()
  const found = sectionById(section ?? params.id)
  // Only real topics are valid; /topic/anything-else goes home.
  if (!found || (!section && !found.path.startsWith('/topic/'))) return <Navigate to="/home" replace />
  const { id, label, host } = found

  return (
    <Screen nav>
      <TopBar title={t(label)} onBack={() => navigate('/home')} />
      <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 pb-3 short:pb-8 wide:pb-10 text-center">
        <div className="relative mt-4 grid size-40 place-items-center rounded-full bg-white [box-shadow:var(--rim-light),var(--elev-4)]">
          <SectionIcon id={id} className="pop-3d size-28" />
          <span className="absolute -top-1 -right-2 inline-flex items-center gap-1 rounded-full bg-gold px-3 py-1 text-sm font-black text-ink [box-shadow:var(--rim-tint),var(--elev-2)]">
            <Icon name="clock" width="1em" height="1em" />
            {t('soon.badge')}
          </span>
        </div>
        <div className="flex max-w-sm items-end gap-3 text-left">
          <Avatar hero={host} mood="thoughtful" className="size-[min(4rem,15vw)]" />
          <p className="edge-light relative rounded-[1.5rem] rounded-bl-md mat-paper px-4 py-3 text-lg font-semibold text-ink">
            {t('soon.text')}
          </p>
        </div>
        <Button variant="accent" onClick={() => navigate('/home')}>
          <Icon name="home" />
          {t('soon.back')}
        </Button>
      </div>
    </Screen>
  )
}
