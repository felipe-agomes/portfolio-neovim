/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE?: string;
  readonly VITE_APP_DESCRIPTION?: string;
  readonly VITE_APP_VERSION?: string;
  readonly VITE_APP_URL?: string;
  readonly VITE_BASE_PATH?: string;
  readonly VITE_PAGE_SIZE?: string;
  readonly VITE_GIT_BRANCH?: string;
  readonly VITE_PORTFOLIO_VIEW?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
