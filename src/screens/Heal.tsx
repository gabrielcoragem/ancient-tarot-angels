import type { Go } from '../App'
import { Sounds } from './Sounds'
import { Prayers } from './Prayers'

export function Heal({ tab, go }: { tab: 'sounds' | 'prayers'; go: Go }) {
  return (
    <div className="screen">
      <div className="switch" role="tablist" data-on={tab}>
        <span className="switch__pill" aria-hidden />
        <button role="tab" aria-selected={tab === 'sounds'} className={tab === 'sounds' ? 'on' : ''} onClick={() => go('heal', 'sounds')}>
          Angelic Sounds
        </button>
        <button role="tab" aria-selected={tab === 'prayers'} className={tab === 'prayers' ? 'on' : ''} onClick={() => go('heal', 'prayers')}>
          Healing Prayers
        </button>
      </div>
      {tab === 'sounds' ? <Sounds /> : <Prayers />}
    </div>
  )
}
