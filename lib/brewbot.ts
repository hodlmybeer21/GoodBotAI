import data from '@/content/brewbot/latest.json'
export const report = data
export type BrewBotReport = typeof data
export const url = 'https://goodbotai.tech/brewbot'
export const pretty = (date: string) => new Date(date+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'America/New_York'})
