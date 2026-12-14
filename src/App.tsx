import { useEffect, useState } from 'react'
import { useStored, type Profile as ProfileT } from './lib/storage'
import { useCounts } from './lib/progress'
import { Icon, type IconName } from './components/Icon'
import { CardSheetProvider, Toaster } from './components/ui'
import { cssVars } from './components/TarotCard'
import { Onboarding } from './screens/Onboarding'
import { Home } from './screens/Home'
import { Reading } from './screens/Reading'
import { Guide } from './screens/Guide'
import { Heal } from './screens/Heal'
import { Surprise } from './screens/Surprise'
import { Profile } from './screens/Profile'
import { Library } from './screens/Library'
import { Academy, Lesson } from './screens/Academy'
import { AngelNumbers } from './screens/AngelNumbers'

export type Route =
  | 'home'
  | 'reading'
  | 'guide'
  | 'heal'
  | 'profile'
  | 'library'
  | 'academy'
  | 'lesson'
  | 'numbers'
  | 'surprise'
const ROUTES: Route[] = ['home', 'reading', 'guide', 'heal', 'profile', 'library', 'academy', 'lesson', 'numbers', 'surprise']

/** Navigate, e.g. go('heal', 'prayers') → #/heal/prayers */
export type Go = (route: Route, param?: string) => void

const TABS: { route: Route; label: string; icon: IconName }[] = [
  { route: 'home', label: 'Home', icon: 'home' },
  { route: 'reading', label: 'Reading', icon: 'cards' },
  { route: 'guide', label: 'Guide', icon: 'candle' },
  { route: 'heal', label: 'Heal', icon: 'heal' },
  { route: 'profile', label: 'Profile', icon: 'user' },
]

/** Sub-pages and the tab they belong to (for the tab indicator and the back button). */
const PARENT: Partial<Record<Route, Route>> = {
  library: 'home',
  academy: 'home',
  lesson: 'academy',
  numbers: 'home',
  surprise: 'home',
}

const parseHash = (): { route: Route; param: string } => {
  const [r = '', param = ''] = window.location.hash.replace(/^#\/?/, '').split('/')
  return { route: ROUTES.includes(r as Route) ? (r as Route) : 'home', param: decodeURIComponent(param) }
}

export default function App() {
  const [profile, setProfile] = useStored<ProfileT | null>('profile', null)
  const [{ route, param }, setLoc] = useState(parseHash)

  useEffect(() => {
    const onHash = () => {
      setLoc(parseHash())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go: Go = (r, p) => {
    window.location.hash = `/${r}${p ? `/${encodeURIComponent(p)}` : ''}`
  }

  if (!profile) {
    return (
      <div className="app app--bare">
        <Sky />
        <Onboarding
          onDone={(p) => {
            setProfile(p)
            go('reading')
          }}
        />
      </div>
    )
  }

  const tabRoute = TABS.some((t) => t.route === route) ? route : route === 'lesson' ? 'home' : PARENT[route] ?? 'home'
  const tabIndex = TABS.findIndex((t) => t.route === tabRoute)
  const parent = PARENT[route]

  return (
    <CardSheetProvider>
      <div className="app">
        <Sky />
        <TopBar profile={profile} go={go} back={parent ? () => go(parent) : undefined} />
        <main key={route === 'heal' ? route : `${route}/${param}`} className="page">
          {route === 'home' && <Home profile={profile} go={go} />}
          {route === 'reading' && <Reading profile={profile} go={go} />}
          {route === 'guide' && <Guide profile={profile} />}
          {route === 'heal' && <Heal tab={param === 'prayers' ? 'prayers' : 'sounds'} go={go} />}
          {route === 'profile' && <Profile profile={profile} go={go} />}
          {route === 'library' && <Library />}
          {route === 'academy' && <Academy go={go} />}
          {route === 'lesson' && <Lesson id={param} go={go} />}
          {route === 'numbers' && <AngelNumbers initial={param} />}
          {route === 'surprise' && <Surprise profile={profile} />}
        </main>
        <nav className="tabbar" style={cssVars({ '--i': tabIndex })} aria-label="Main">
          <span className="tabbar__pill" aria-hidden />
          {TABS.map((t) => (
            <button
              key={t.route}
              className={tabRoute === t.route ? 'on' : ''}
              onClick={() => go(t.route)}
              aria-label={t.label}
              aria-current={tabRoute === t.route ? 'page' : undefined}
            >
              <Icon name={t.icon} size={22} />
              <small>{t.label}</small>
            </button>
          ))}
        </nav>
        <Toaster />
      </div>
    </CardSheetProvider>
  )
}

function TopBar({ profile, go, back }: { profile: ProfileT; go: Go; back?: () => void }) {
  const { streak } = useCounts()
  return (
    <header className="topbar">
      {back ? (
        <button className="icon-btn" onClick={back} aria-label="Back">
          <Icon name="back" />
        </button>
      ) : (
        <span className="brand">
          <span>Ancient Tarot</span> <span><em>of the</em> Angels</span>
        </span>
      )}
      <div className="topbar__right">
        {streak > 0 && (
          <span className="streak" title={`${streak}-day streak`}>
            <Icon name="flame" size={15} /> {streak}
          </span>
        )}
        <button className="avatar" onClick={() => go('profile')} aria-label="Profile">
          {profile.name.charAt(0).toUpperCase()}
        </button>
      </div>
    </header>
  )
}

function Sky() {
  return (
    <div className="sky" aria-hidden>
      <div className="sky__stars sky__stars--a" />
      <div className="sky__stars sky__stars--b" />
      <div className="sky__glow" />
      <span className="sky__shooting" />
    </div>
  )
}
