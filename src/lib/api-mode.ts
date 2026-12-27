/** API-mode flag: the app talks to the real backend only when VITE_API_BASE is set. */
export const API_BASE = ((import.meta.env['VITE_API_BASE'] as string | undefined) ?? '').replace(/\/$/, '');
export const API_ENABLED = API_BASE.length > 0;
