/**
 * API / environment config.
 * Flip USE_MOCK to false when the Node backend is deployed.
 */
export const APP_ENV = {
  /** Base URL for the Express API (no trailing slash). */
  API_BASE_URL: 'https://api.nannynest.example.com/v1',

  /**
   * true  → local mock data (default until backend ships)
   * false → live REST + JWT refresh
   */
  USE_MOCK: true,

  REQUEST_TIMEOUT_MS: 15000,
  MAX_RETRIES: 2,
  RETRY_BASE_DELAY_MS: 600,
} as const;

export const API_BASE_URL = APP_ENV.API_BASE_URL;
