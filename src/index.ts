/** @securist/geolite2-bridge */
export const packageId = 'geolite2-bridge' as const
export const org = 'securist' as const
export function banner(): string {
  return `[Securist] ${org}/${packageId} · UNCLASSIFIED // PUBLIC SOURCE`
}
