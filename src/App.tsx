import { useEffect, useState } from 'react'
import { useStored, type Profile as ProfileT } from './lib/storage'
import { Onboarding } from './screens/Onboarding'
import { Home } from './screens/Home'
import { Reading } from './screens/Reading'
import { Guide } from './screens/Guide'
import { Sounds } from './screens/Sounds'
import { Prayers } from './screens/Prayers'
import { Surprise } from './screens/Surprise'
import { Profile } from './screens/Profile'

export type Route = 'home' | 'reading' | 'guide' | 'sounds' | 'prayers' | 'surprise' | 'profile'
const ROUTES: Route[] = ['home', 'reading', 'guide', 'sounds', 'prayers', 'surprise', 'profile']

const TABS: { route: Route; label: string; icon: string }[] = [
  { route: 'home', label: 'Home', icon: '✧' },
  { route: 'reading', label: 'Reading', icon: '✦' },
  { route: 'guide', label: 'Guide', icon: '🕯' },
  { route: 'sounds', label: 'Sounds', icon: '♫' },
  { route: 'prayers', label: 'Prayers', icon: '🙏' },
]

const fromHash = (): Route => {
  const r = window.location.hash.replace('#/', '') as Route
  return ROUTES.includes(r) ? r : 'home'
}

export default function App() {
  const [profile, setProfile] = useStored<ProfileT | null>('profile', null)
  const [route, setRoute] = useState<Route>(fromHash)

  useEffect(() => {
    const onHash = () => {
      setRoute(fromHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = (r: Route) => {
    window.location.hash = `/${r}`
  }

  if (!profile) {
    return (
      <div className="app">
        <Stars />
        <Onboarding
          onDone={(p) => {
            setProfile(p)
            go('reading')
          }}
        />
      </div>
    )
  }

  return (
    <div className="app">
      <Stars />
      <div className="topbar">
        <span className="brand">Ancient Tarot <em>of the</em> Angels</span>
        <button className="avatar" onClick={() => go('profile')} aria-label="Profile">
          {profile.name.charAt(0).toUpperCase()}
        </button>
      </div>
      <main key={route}>
        {route === 'home' && <Home profile={profile} go={go} />}
        {route === 'reading' && <Reading profile={profile} />}
        {route === 'guide' && <Guide profile={profile} />}
        {route === 'sounds' && <Sounds />}
        {route === 'prayers' && <Prayers />}
        {route === 'surprise' && <Surprise profile={profile} />}
        {route === 'profile' && <Profile profile={profile} />}
      </main>
      <nav className="tabbar">
        {TABS.map((t) => (
          <button key={t.route} className={route === t.route ? 'on' : ''} onClick={() => go(t.route)}>
            <span>{t.icon}</span>
            <small>{t.label}</small>
          </button>
        ))}
      </nav>
    </div>
  )
}

function Stars() {
  return <div className="stars" aria-hidden />
}
