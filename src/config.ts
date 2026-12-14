/** Brand, guide and subscription configuration. Override any value with Vite env vars on Vercel. */
export const APP_NAME = 'Ancient Tarot of the Angels'
export const GUIDE_NAME: string = import.meta.env.VITE_GUIDE_NAME || 'Celestino'

/** Where "Message your guide" points: WhatsApp link, mailto:, Telegram, help desk… Hidden when empty. */
export const GUIDE_CONTACT_URL: string = import.meta.env.VITE_GUIDE_CONTACT_URL || ''

/**
 * Where the member sees and cancels their subscription. Default: Link, Stripe's account for buyers.
 * They sign in with their purchase email and open "Recurring" to see and cancel subscriptions.
 */
export const SUBSCRIPTIONS_URL: string = import.meta.env.VITE_SUBSCRIPTIONS_URL || 'https://app.link.com'

/** Support email. The default is a FICTITIOUS example: replace it before launch. */
export const SUPPORT_EMAIL: string = import.meta.env.VITE_SUPPORT_EMAIL || 'support@ancienttarotangels.com'

export const PLAN_NAME: string = import.meta.env.VITE_PLAN_NAME || APP_NAME
/** Shown next to the plan name, e.g. "$37/month". Hidden when empty. */
export const PLAN_PRICE: string = import.meta.env.VITE_PLAN_PRICE || ''
