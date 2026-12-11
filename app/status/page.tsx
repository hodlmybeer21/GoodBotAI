import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Service Status',
  description:
    'Current operational status and recent changes across the GoodBotAI ecosystem.',
  alternates: { canonical: '/status' },
  metadataBase: new URL('https://goodbotai.tech'),
};

const SERVICES = [
  { name: 'TrainField AI — practice and scoring', url: 'https://training.goodbotai.tech/status' },
  { name: 'BrewBot — weekly beer-industry brief', url: 'https://goodbotai.tech/brewbot' },
  { name: 'GoodBotAI umbrella site', url: 'https://goodbotai.tech' },
];

const CHANGES = [
  {
    date: '2026-12-11',
    title: 'TrainField growth build live',
    body: 'Five industry landing pages, a comparison page, email capture on the demo debrief, and a weekly practice-tip newsletter.',
  },
  {
    date: '2026-12-11',
    title: 'BrewBot now pulls live headlines',
    body: 'The report is built from live trade feeds every Monday instead of a hardcoded snapshot. The first run gathered 115 headlines across three sources.',
  },
  {
    date: '2026-12-11',
    title: 'AI agent discovery enabled',
    body: 'Both sites publish llms.txt, an ARD manifest, an API catalog and an MCP server card, and serve a markdown version of the home page to clients that ask for one.',
  },
];

export default function StatusPage() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Service Status',
    url: 'https://goodbotai.tech/status',
    description: 'Current operational status and recent changes across the GoodBotAI ecosystem.',
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-16">
        <div className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-3">
          Status
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
          Everything is <span className="text-amber-400">operational</span>
        </h1>
        <p className="text-gray-400 leading-relaxed mb-12">
          If something breaks, this page says so here first.
        </p>

        <h2 className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-4">
          Services
        </h2>
        <ul className="mb-14">
          {SERVICES.map((s) => (
            <li
              key={s.name}
              className="flex items-center gap-3 py-3 border-b border-white/5 flex-wrap"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 flex-shrink-0" />
              <Link href={s.url} className="text-white hover:text-amber-400 transition-colors">
                {s.name}
              </Link>
              <span className="text-xs uppercase tracking-widest text-green-400 ml-auto">
                Operational
              </span>
            </li>
          ))}
        </ul>

        <h2 className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-4">
          Changelog
        </h2>
        <div className="mb-10">
          {CHANGES.map((c) => (
            <div key={c.title} className="py-4 border-b border-white/5">
              <div className="text-xs uppercase tracking-widest text-amber-400 mb-1.5">
                {c.date}
              </div>
              <div className="font-medium text-white mb-1.5">{c.title}</div>
              <p className="text-sm text-gray-400 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>

        <p className="text-sm text-gray-500">
          A machine-readable version of this feed is at{' '}
          <Link href="/status.json" className="text-amber-400 hover:underline">
            /status.json
          </Link>
          .
        </p>
      </main>
    </div>
  );
}
