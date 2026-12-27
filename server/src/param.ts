/** Safely extracts a string route param from Express 5 (which types params as string | string[]). */
export function param(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? '';
  return value ?? '';
}
