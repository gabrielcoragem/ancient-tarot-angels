import { APP_NAME, GUIDE_CONTACT_URL, GUIDE_NAME, SUPPORT_EMAIL } from '../config'
import { guardianAngel } from '../lib/reading'
import { clearAll, type Profile as P } from '../lib/storage'

export function Profile({ profile }: { profile: P }) {
  const angel = guardianAngel(profile)
  return (
    <div className="screen">
      <header className="hero">
        <p className="eyebrow">Your sanctuary</p>
        <h1 className="display display--sm">{profile.name}</h1>
      </header>
      <section className="panel">
        <dl className="details">
          <dt>Email</dt><dd>{profile.email}</dd>
          <dt>Birth date</dt><dd>{new Date(profile.birthDate + 'T12:00').toLocaleDateString('en-US')}</dd>
          <dt>Guardian angel</dt><dd>{angel.name}</dd>
          <dt>Member since</dt><dd>{new Date(profile.joinedAt).toLocaleDateString('en-US')}</dd>
          <dt>Your guide</dt><dd>{GUIDE_NAME}</dd>
        </dl>
      </section>

      {(GUIDE_CONTACT_URL || SUPPORT_EMAIL) && (
        <section className="panel">
          <p className="eyebrow">Need help?</p>
          {GUIDE_CONTACT_URL && <a className="btn btn--gold" href={GUIDE_CONTACT_URL} target="_blank" rel="noreferrer">Message your guide</a>}
          {SUPPORT_EMAIL && <p className="body">Support & refunds: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>}
        </section>
      )}

      <section className="panel">
        <p className="eyebrow">Install the app</p>
        <p className="body">
          On iPhone: tap <strong>Share</strong> → <strong>Add to Home Screen</strong>. On Android: tap the menu
          <strong> ⋮</strong> → <strong>Install app</strong>.
        </p>
      </section>

      <button
        className="btn btn--ghost"
        onClick={() => {
          if (confirm('Sign out and erase your reading from this device?')) clearAll()
        }}
      >
        Sign out
      </button>

      <p className="fine disclaimer">
        {APP_NAME} is offered for spiritual reflection and entertainment. Readings are not predictions of guaranteed
        results and do not replace professional financial, medical, legal or psychological advice.
      </p>
    </div>
  )
}
