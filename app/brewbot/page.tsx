import type { Metadata } from 'next'
import { promises as fs } from 'fs'
import path from 'path'
import BrewBotClient from './BrewBotClient'
import { EMPTY_REPORT, type BrewBotReport } from '@/lib/brewbot'

export const metadata: Metadata = {
  title: 'BrewBot — Beer Industry Intelligence | GoodBotAI',
  description: 'BrewBot scans NBWA data, trade publications, and craft beer news — delivered every Monday as a concise executive summary for distributors and industry professionals.',
  metadataBase: new URL('https://goodbotai.tech'),
}

// Rendered per request, not at build time. The report file is replaced every
// week; a prerendered page would keep showing the version from the last
// build until the next deploy happened to trigger.
export const dynamic = 'force-dynamic'
export const revalidate = 0

/**
 * The report is a JSON file written weekly by scripts/build_brewbot_report.py
 * and committed to the repo. Reading it at request time (with a short cache)
 * means the page always shows a real, dated report.
 *
 * If the file is missing or malformed the page still renders, with an empty
 * report, rather than 500ing.
 */
async function loadReport(): Promise<BrewBotReport> {
  try {
    const file = path.join(process.cwd(), 'content', 'brewbot', 'latest.json')
    const raw = await fs.readFile(file, 'utf8')
    const parsed = JSON.parse(raw) as BrewBotReport
    if (!parsed || !Array.isArray(parsed.themes)) return EMPTY_REPORT
    return parsed
  } catch {
    return EMPTY_REPORT
  }
}

export default async function BrewBot() {
  const report = await loadReport()
  return <BrewBotClient report={report} />
}
