type AuthFailureHandler = () => void;

let authFailureHandler: AuthFailureHandler | null = null;

/** Register once from AppProviders to clear Redux + React Query on refresh failure. */
export const setAuthFailureHandler = (handler: AuthFailureHandler) => {
  authFailureHandler = handler;
};

export const notifyAuthFailure = () => {
  authFailureHandler?.();
};
