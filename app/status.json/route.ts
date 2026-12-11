import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * Machine-readable status and changelog feed.
 *
 * The status page links to this so an agent can check service state without
 * parsing HTML.
 */
export async function GET() {
  return NextResponse.json({
    status: 'operational',
    updated: new Date().toISOString(),
    services: [
      { id: 'trainfield', name: 'TrainField AI — practice and scoring', status: 'operational', url: 'https://training.goodbotai.tech/status' },
      { id: 'brewbot', name: 'BrewBot — weekly beer-industry brief', status: 'operational', url: 'https://goodbotai.tech/brewbot' },
      { id: 'umbrella', name: 'GoodBotAI umbrella site', status: 'operational', url: 'https://goodbotai.tech' },
    ],
    changes: [
      {
        date: '2026-12-11',
        title: 'TrainField growth build live',
        body: 'Five industry landing pages, a comparison page, email capture on the demo debrief, and a weekly practice-tip newsletter.',
      },
      {
        date: '2026-12-11',
        title: 'BrewBot now pulls live headlines',
        body: 'The report is built from live trade feeds every Monday instead of a hardcoded snapshot.',
      },
      {
        date: '2026-12-11',
        title: 'AI agent discovery enabled',
        body: 'Both sites publish llms.txt, an ARD manifest, an API catalog and an MCP server card.',
      },
    ],
    links: {
      statusPage: 'https://goodbotai.tech/status',
      documentation: 'https://goodbotai.tech/llms-full.txt',
      apiCatalog: 'https://goodbotai.tech/.well-known/api-catalog',
    },
  });
}
