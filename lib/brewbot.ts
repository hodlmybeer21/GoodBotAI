/**
 * The shape of content/brewbot/latest.json.
 *
 * The file is written weekly by scripts/build_brewbot_report.py, which pulls
 * live headlines from the beer trade and commits the result. The page renders
 * whatever is in that file, so the report on the site is always a real, dated
 * one rather than a hardcoded snapshot.
 */

export type BrewBotHeadline = {
  title: string
  link: string
  source: string
}

export type BrewBotTheme = {
  label: string
  emoji: string
  count: number
  headlines: BrewBotHeadline[]
}

export type BrewBotHighlight = BrewBotHeadline & {
  theme: string
}

export type BrewBotReport = {
  week: string
  generatedAt: string
  sources: number
  sourceNames: string[]
  headlinesScanned: number
  themes: BrewBotTheme[]
  highlights: BrewBotHighlight[]
  notes?: string
}

/** Used when the report file is missing or unreadable. */
export const EMPTY_REPORT: BrewBotReport = {
  week: 'Report building',
  generatedAt: '',
  sources: 0,
  sourceNames: [],
  headlinesScanned: 0,
  themes: [],
  highlights: [],
  notes: 'The latest report is being generated. Check back shortly.',
}
