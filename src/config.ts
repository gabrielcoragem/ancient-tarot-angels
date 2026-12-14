/** Brand + guide configuration. Override with Vite env vars on Vercel. */
export const APP_NAME = 'Ancient Tarot of the Angels'
export const GUIDE_NAME: string = import.meta.env.VITE_GUIDE_NAME || 'Celestino'
/** Where "Message your guide" points: WhatsApp link, mailto:, Telegram, help desk… Hidden when empty. */
export const GUIDE_CONTACT_URL: string = import.meta.env.VITE_GUIDE_CONTACT_URL || ''
export const SUPPORT_EMAIL: string = import.meta.env.VITE_SUPPORT_EMAIL || ''
