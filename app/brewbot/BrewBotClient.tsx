'use client'

import Link from 'next/link'
import { useState } from 'react'
import DonateModal from '@/components/DonateModal'
import type { BrewBotReport } from '@/lib/brewbot'

export default function BrewBotClient({ report }: { report: BrewBotReport }) {
  const [showDonate, setShowDonate] = useState(false)

  const metrics = [
    { label: 'Headlines Scanned', value: String(report.headlinesScanned), sub: 'Per weekly cycle', icon: '🔍' },
    { label: 'Trade Sources', value: String(report.sources), sub: report.sourceNames.join(', '), icon: '📡' },
    { label: 'Key Themes', value: String(report.themes.length), sub: 'Per report edition', icon: '🎯' },
    { label: 'Next Edition', value: 'Mon 7:15 AM', sub: 'Every week, automatically', icon: '⏰' },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center px-4 pt-24 pb-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-orange-500/3 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-sm font-medium mb-8">
            <span>🍺</span>
            <span>GoodBot&apos;s Beer Industry Intelligence</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
            Beer industry intel,
            <br />
            <span className="text-amber-400">delivered every Monday.</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto px-2">
            BrewBot scans NBWA data, trade publications, and craft beer news — then delivers a concise executive summary built for distributors and industry professionals. No fluff. Just signal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <a href="#latest-report" className="px-6 sm:px-8 py-3 sm:py-4 bg-amber-500 hover:bg-amber-600 text-dark-900 font-bold rounded-xl transition-colors text-center">
              See Latest Report
            </a>
            <a href="#subscribe" className="px-6 sm:px-8 py-3 sm:py-4 border border-white/20 hover:border-white/40 rounded-xl font-semibold transition-colors text-center">
              Get it free
            </a>
          </div>
        </div>
      </section>

      {/* What BrewBot Does */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-4 text-center">What BrewBot Tracks</h2>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-12 sm:mb-16 text-center">Every Week, So You Don&apos;t Have To</h3>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {[
              { icon: '📊', title: 'NBWA Beer Purchasers Index', desc: 'Monthly distributor sentiment survey — the only real-time pulse of the beer channel.' },
              { icon: '🏭', title: 'Craft Closures & Openings', desc: 'Track which breweries are closing, which are opening, and what size segments are holding.' },
              { icon: '🤝', title: 'M&A Activity', desc: 'Mergers, acquisitions, and distribution rights shifts that change the competitive landscape.' },
              { icon: '💰', title: 'Tariff Impacts', desc: 'Aluminum, hops, glass, and imports — what\'s moving costs and what\'s pass-through.' },
              { icon: '📋', title: 'Distributor Perspective', desc: 'Written from the distributor\'s seat — operational reality, not headlines.' },
              { icon: '⚡', title: 'Weekly Automation', desc: 'Delivered Monday at 7:15 AM ET via Telegram, Notion, and email. Zero effort after setup.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="bg-dark-700 rounded-xl border border-white/10 p-6 hover:border-amber-500/30 transition-colors">
                <span className="text-3xl mb-4 block">{icon}</span>
                <h4 className="font-bold text-lg mb-2">{title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Report */}
      <section id="latest-report" className="py-16 sm:py-24 px-4 sm:px-6 bg-dark-800/50 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-16">
            <div>
              <h2 className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-2">Latest Report</h2>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold">Week of {report.week}</h3>
            </div>
            <p className="text-xs text-gray-500">
              {report.headlinesScanned} headlines scanned across {report.sources} sources
            </p>
          </div>

          {/* Metrics strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
            {metrics.map(({ label, value, sub, icon }) => (
              <div key={label} className="bg-dark-700 rounded-xl border border-white/10 p-4 sm:p-5 text-center">
                <span className="text-2xl mb-2 block">{icon}</span>
                <div className="text-xl sm:text-2xl font-bold text-white mb-1">{value}</div>
                <div className="text-xs text-gray-400">{label}</div>
                <div className="text-xs text-gray-500 mt-0.5">{sub}</div>
              </div>
            ))}
          </div>

          {/* Theme cards */}
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
            {report.themes.map((theme) => (
              <div key={theme.label} className="bg-dark-700 rounded-xl border border-white/10 p-4 sm:p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl flex-shrink-0 mt-0.5">{theme.emoji}</span>
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">{theme.label}</div>
                    <div className="text-xs text-gray-500">
                      {theme.count} {theme.count === 1 ? 'headline' : 'headlines'} this week
                    </div>
                  </div>
                </div>
                <ul className="space-y-2">
                  {theme.headlines.map((h) => (
                    <li key={h.link || h.title} className="text-sm text-gray-300 leading-relaxed">
                      <a
                        href={h.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-amber-400 transition-colors"
                      >
                        {h.title}
                      </a>
                      <span className="text-xs text-gray-500 ml-1">({h.source})</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Highlights */}
          {report.highlights.length > 0 ? (
            <div className="bg-dark-700 rounded-2xl border border-white/10 p-5 sm:p-8">
              <h4 className="font-semibold text-base mb-4 text-gray-200">Key Headlines</h4>
              <ul className="space-y-3">
                {report.highlights.map((h) => (
                  <li key={h.link || h.title} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                    <span className="text-amber-400 flex-shrink-0 mt-0.5">•</span>
                    <span>
                      <a href={h.link} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                        {h.title}
                      </a>
                      <span className="text-xs text-gray-500 ml-1">({h.source})</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-white/10 text-xs text-gray-500">
                {report.headlinesScanned} headlines scanned · {report.themes.length} key themes · Distributor perspective
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* CTA */}
      <section id="subscribe" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-4xl mb-6 block">📬</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Get BrewBot in Your Inbox</h2>
          <p className="text-gray-400 mb-8 leading-relaxed text-sm sm:text-base">
            Every Monday morning. One page. Everything that happened in beer that matters. Free, and one click to leave.
          </p>
          <SubscribeForm />
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 mt-6">
            <a
              href="https://training.goodbotai.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-3 sm:py-4 border border-white/20 hover:border-white/40 rounded-xl font-semibold transition-colors text-center"
            >
              Train your reps with AI →
            </a>
            <Link href="/" className="px-6 sm:px-8 py-3 sm:py-4 border border-white/20 hover:border-white/40 rounded-xl font-semibold transition-colors text-center">
              ← Back to GoodBotAI
            </Link>
          </div>

          {/* Support CTA */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-gray-500 text-xs mb-4 uppercase tracking-widest">Support this work</p>
            <button
              onClick={() => setShowDonate(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-500/10 border border-orange-500/30 rounded-xl hover:border-orange-500/60 transition-colors text-orange-400 text-sm font-medium cursor-pointer"
            >
              <span>₿</span> Send Bitcoin
            </button>
            <p className="text-gray-600 text-xs mt-3">Your support keeps BrewBot running and free.</p>
          </div>
        </div>
      </section>

      {showDonate && <DonateModal onClose={() => setShowDonate(false)} />}
    </>
  )
}

function SubscribeForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) return
    setStatus('sending')
    setMessage('')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data?.error || 'Could not subscribe')
      setStatus('done')
      setMessage(data?.message || 'Subscribed! Check your inbox to confirm.')
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error ? err.message : 'Could not subscribe')
    }
  }

  if (status === 'done') {
    return (
      <div className="px-6 py-5 bg-dark-700 border border-green-500/30 rounded-xl">
        <p className="text-green-400 font-semibold mb-1">You&apos;re on the list.</p>
        <p className="text-gray-300 text-sm">{message}</p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="px-4">
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          aria-label="Email address"
          className="px-4 py-3 bg-dark-700 border border-white/20 rounded-xl text-white placeholder-gray-500 outline-none focus:border-amber-500 w-full sm:w-80"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="px-6 sm:px-8 py-3 bg-amber-500 hover:bg-amber-600 text-dark-900 font-bold rounded-xl transition-colors disabled:opacity-60"
        >
          {status === 'sending' ? 'Subscribing…' : 'Get it free'}
        </button>
      </div>
      {status === 'error' ? (
        <p className="text-red-400 text-sm mt-3">{message}</p>
      ) : (
        <p className="text-gray-500 text-xs mt-3">One email a week. Unsubscribe in one click.</p>
      )}
    </form>
  )
}
