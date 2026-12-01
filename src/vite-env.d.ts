/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_EMAIL_API_URL: string;
    readonly VITE_EMAIL_API_KEY: string;
    readonly VITE_EMAIL_TO: string;
    readonly VITE_RECAPTCHA_KEY: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
