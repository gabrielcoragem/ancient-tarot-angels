import { useState } from 'react'
import { APP_NAME, GUIDE_CONTACT_URL, GUIDE_NAME, PLAN_NAME, PLAN_PRICE, SUBSCRIPTIONS_URL, SUPPORT_EMAIL } from '../config'
import { Icon } from '../components/Icon'
import { toast } from '../components/ui'
import { guardianAngel } from '../lib/reading'
import { ACHIEVEMENTS, JOURNEY, READING_TOTAL, useCounts } from '../lib/progress'
import { clearAll, clearProgress, type Profile as P } from '../lib/storage'
import type { Go } from '../App'

const fmt = (d: Date, opts?: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', opts)

export function Profile({ profile, go }: { profile: P; go: Go }) {
  const angel = guardianAngel(profile)
  const c = useCounts()
  const unlocked = ACHIEVEMENTS.filter((a) => a.test(c)).length

  return (
    <div className="screen stagger">
      <header className="profile-head">
        <span className="avatar avatar--big">{profile.name.charAt(0).toUpperCase()}</span>
        <div>
          <p className="eyebrow">My profile</p>
          <h1 className="display display--sm">{profile.name}</h1>
          <p className="muted small">Member since {fmt(new Date(profile.joinedAt), { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>
      </header>

      <div className="stats">
        <div><strong>{c.reading}/{READING_TOTAL}</strong><span>Reading</span></div>
        <div><strong>{c.journey}/{JOURNEY.length}</strong><span>Journey</span></div>
        <div><strong>{c.streak}</strong><span>Day streak</span></div>
      </div>

      <Subscription />

      <div className="step__head">
        <p className="section-title">Achievements</p>
        <span className="pill">{unlocked}/{ACHIEVEMENTS.length}</span>
      </div>
      <div className="achievements">
        {ACHIEVEMENTS.map((a) => {
          const ok = a.test(c)
          return (
            <div key={a.id} className={`ach ${ok ? 'ok' : ''}`}>
              <span className="ach__icon"><Icon name={ok ? a.icon : 'lock'} size={20} /></span>
              <strong>{a.title}</strong>
              <small>{a.desc}</small>
            </div>
          )
        })}
      </div>

      <p className="section-title">My details</p>
      <section className="panel">
        <dl className="details">
          <dt>Email</dt><dd>{profile.email}</dd>
          <dt>Birth date</dt><dd>{fmt(new Date(profile.birthDate + 'T12:00'))}</dd>
          <dt>Guardian angel</dt>
          <dd><button className="link-btn" onClick={() => go('surprise')}>{angel.name} <Icon name="arrow" size={14} /></button></dd>
          <dt>Your guide</dt><dd>{GUIDE_NAME}</dd>
        </dl>
      </section>

      <Support />

      <p className="section-title">Install the app</p>
      <section className="panel install">
        <span className="badge"><Icon name="download" size={20} /></span>
        <p className="body">
          <strong>iPhone:</strong> tap <strong>Share</strong> → <strong>Add to Home Screen</strong>.<br />
          <strong>Android:</strong> tap the menu <strong>⋮</strong> → <strong>Install app</strong>.
        </p>
      </section>

      <div className="stack">
        <button
          className="btn btn--ghost btn--danger"
          onClick={() => {
            if (confirm('Reset your progress on this device? Your reading cards stay the same.')) {
              clearProgress()
              toast('Progress reset')
            }
          }}
        >
          <Icon name="refresh" size={18} /> Reset my progress
        </button>
        <button
          className="btn btn--ghost btn--danger"
          onClick={() => {
            if (confirm('Sign out and erase your reading and progress from this device?')) clearAll()
          }}
        >
          <Icon name="logout" size={18} /> Sign out of this device
        </button>
      </div>

      <p className="fine disclaimer">
        {APP_NAME} is offered for spiritual reflection and entertainment. Readings are not predictions of guaranteed
        results and do not replace professional financial, medical, legal or psychological advice.
      </p>
    </div>
  )
}

/* ---------- Subscription (Stripe / Link) ---------- */

function Subscription() {
  const [confirmCancel, setConfirmCancel] = useState(false)
  const openPortal = () => window.open(SUBSCRIPTIONS_URL, '_blank', 'noopener')
  return (
    <>
      <p className="section-title">My subscription</p>
      <section className="sub-card">
        <div className="sub-top">
          <span className="badge badge--gold"><Icon name="card" size={20} /></span>
          <div className="sub-top__text">
            <strong>{PLAN_NAME}</strong>
            <small>Full access{PLAN_PRICE ? ` · ${PLAN_PRICE}` : ''}</small>
          </div>
          <span className="sub-status">Active</span>
        </div>
        <ul className="sub-perks">
          <li><Icon name="check" size={16} /> Complete reading, Ask the Guide and daily card</li>
          <li><Icon name="check" size={16} /> 8 angelic sounds, 24 prayers, Academy and bonuses</li>
          <li><Icon name="check" size={16} /> Payments processed securely by Stripe</li>
        </ul>
        <button className="btn btn--gold" onClick={openPortal}>
          <Icon name="ext" size={18} /> View my subscriptions on Stripe
        </button>
        <p className="sub-note">
          You will open Link, Stripe’s secure account for shoppers. Sign in with the email you used to pay and open{' '}
          <strong>Recurring</strong> (Subscriptions): there you can see your active subscriptions, your renewal date and the{' '}
          <strong>Manage subscription</strong> option to cancel.
        </p>
        {!confirmCancel ? (
          <button className="btn btn--ghost btn--danger" onClick={() => setConfirmCancel(true)}>
            Cancel my subscription
          </button>
        ) : (
          <div className="cancel-box reveal-text">
            <strong>Are you sure you want to cancel?</strong>
            <p>
              At the end of the period you already paid for, you will lose access to your reading, Ask the Guide, the
              angelic sounds, the prayers and your bonuses. Your progress stays saved on this device.
            </p>
            <button className="btn btn--gold" onClick={() => setConfirmCancel(false)}>I want to stay</button>
            <button className="btn btn--ghost btn--danger" onClick={openPortal}>Continue to cancel</button>
            <p className="sub-note">
              Don’t see the cancel option, or your subscription doesn’t show up? Email us at{' '}
              <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('Cancel my subscription')}`}>{SUPPORT_EMAIL}</a>{' '}
              with your purchase email and we will cancel it for you.
            </p>
          </div>
        )}
      </section>
    </>
  )
}

/* ---------- Help & support ---------- */

const FAQ: [string, string][] = [
  [
    'How do I cancel my subscription?',
    `Tap “Cancel my subscription” above. Link (Stripe) will open: sign in with your purchase email, go to Recurring, choose the subscription and tap Manage subscription. If it doesn’t show up, email ${SUPPORT_EMAIL}.`,
  ],
  [
    'When will I be charged?',
    'Your charge date is in your welcome email. You can also see the exact date of your next charge in Link (Stripe), under Recurring.',
  ],
  [
    'How do I ask for a refund?',
    `Email ${SUPPORT_EMAIL} with your purchase email. We will help you according to the guarantee of your purchase.`,
  ],
  [
    'Is my progress saved?',
    'Yes, on this device. If you change phones or clear your browser data, your progress starts again — but your reading cards stay the same, because they come from your name, email and birth date.',
  ],
  ['Why does my reading never change?', 'Your complete reading is personal: it is drawn from your name, email and birth date, like a birth chart. For new guidance every day, use the Daily Card and Ask the Guide.'],
]

function Support() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      <p className="section-title">Help & support</p>
      {GUIDE_CONTACT_URL && (
        <a className="support-card" href={GUIDE_CONTACT_URL} target="_blank" rel="noreferrer">
          <span className="badge"><Icon name="candle" size={20} /></span>
          <span className="support-card__text"><strong>Message {GUIDE_NAME}</strong><small>Your personal guide</small></span>
          <Icon name="arrow" />
        </a>
      )}
      <a className="support-card" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Help - ${APP_NAME}`)}`}>
        <span className="badge"><Icon name="mail" size={20} /></span>
        <span className="support-card__text"><strong>Email us</strong><small>{SUPPORT_EMAIL}</small></span>
        <Icon name="arrow" />
      </a>
      <p className="sub-note">We reply within 2 business days.</p>
      <div className="faq">
        {FAQ.map(([q, a], i) => (
          <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              <Icon name="help" size={18} />
              <span>{q}</span>
              <Icon name="arrow" size={16} className="faq-item__chev" />
            </button>
            <div className="faq-item__body">
              <p>{a}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
