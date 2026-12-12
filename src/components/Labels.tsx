export const roadClasses: Record<string, string> = {
  motorway: 'Motorway',
  trunk: 'Major corridor',
  primary: 'Primary road',
  secondary: 'Secondary road',
  tertiary: 'Tertiary road',
  residential: 'Residential street',
  service: 'Service road',
  unclassified: 'Local road',
}

export const number = new Intl.NumberFormat('en', { maximumFractionDigits: 1 })
export const integer = new Intl.NumberFormat('en', { maximumFractionDigits: 0 })

export function roadClass(highway: string) {
  return roadClasses[highway] ?? 'Road'
}

export function minutes(seconds: number | null | undefined) {
  return seconds == null ? '—' : `${number.format(seconds / 60)} min`
}

export function distance(meters: number) {
  return meters >= 1000 ? `${number.format(meters / 1000)} km` : `${integer.format(meters)} m`
}

export function signed(value: number) {
  if (Math.abs(value) < 0.05) return '0'
  return `${value > 0 ? '+' : '−'}${number.format(Math.abs(value))}`
}
