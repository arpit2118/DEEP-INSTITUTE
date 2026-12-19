/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ENQUIRY_MODE?: 'netlify' | 'endpoint' | 'disabled'
  readonly VITE_ENQUIRY_ENDPOINT?: string
  readonly VITE_SITE_URL?: string
  readonly VITE_SHOW_REVIEW_NOTES?: string
}
