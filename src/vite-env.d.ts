/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL: string
  readonly VITE_CONTACT_EMAIL: string
  readonly VITE_PHONE: string
  readonly VITE_WHATSAPP: string
  readonly VITE_GTM_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
