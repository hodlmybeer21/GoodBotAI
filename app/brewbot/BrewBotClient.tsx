'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import DonateModal from '@/components/DonateModal'
import { pretty, type BrewBotReport } from '@/lib/brewbot'

export default function BrewBotClient({ report }: { report: BrewBotReport }) {
  const [showDonate, setShowDonate] = useState(false)

  const {stories,edition} = report
  const [today, setToday] = useState('')
  useEffect(() => {
    const eastern = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/New_York' })
    let timer: number
    const refresh = () => {
      window.clearTimeout(timer)
      setToday(eastern.format(new Date()))
      timer = window.setTimeout(refresh, 60000 - Date.now() % 60000)
    }
    refresh()
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  // Compare calendar dates, not elapsed hours across daylight saving changes.
  const age = (Date.parse(today) - Date.parse(edition)) / 86400000
  let summary = `Field notes for ${pretty(edition)}.`
  if (age >= 7) summary = `Archived edition · ${pretty(edition)}. Check current conditions before acting on these notes.`
  else if (age >= 0) summary = `${stories.length} decisions for the week ahead. Start with the first at your next sales meeting.`
  return (
    <>
      <section className="max-w-4xl mx-auto px-5 pt-28 pb-12">
        <div className="flex justify-between gap-3 text-sm text-amber-400 font-bold"><span>BREWBOT / FIELD NOTES</span><time dateTime={edition}>{pretty(edition)}</time></div>
        <h1 className="mt-6 mb-4 text-4xl sm:text-6xl font-bold tracking-tight">The distributor brief</h1>
        <p role="status" aria-atomic="true" className="text-gray-300 text-lg">{summary}</p>
        <div className="flex gap-4 flex-wrap my-6 text-sm"><a className="text-amber-400 underline" href="#latest-report">Read the brief ↓</a><a className="text-amber-400 underline" href="/brewbot/feed.xml">Follow via RSS ↗</a></div>
        <div id="latest-report" className="space-y-5 scroll-mt-24">
        {stories.map((s,i)=><article key={s.link} className={'rounded-2xl border p-5 sm:p-8 '+(i===0?'border-amber-500/60 bg-amber-500/5':'border-white/10 bg-dark-700')}>
          <div className="text-amber-400 uppercase font-bold tracking-widest text-xs">0{i+1} / {s.label}{i===0?' · Lead decision':''}</div>
          <h2 className="text-2xl font-bold mt-3 mb-4">{s.move}</h2>
          {s.signal && <p className="text-gray-200 mb-3 leading-relaxed">{s.signal}</p>}
          <a className="text-sm text-gray-300 hover:text-amber-400 underline underline-offset-4" href={s.link} target="_blank" rel="noopener noreferrer">[{i+1}] {s.source} · {pretty(s.date)} — {s.title} ↗</a>
          <p className="mt-5 border-l-2 border-amber-400 pl-4 leading-relaxed"><strong className="text-amber-400">Field check · </strong>{s.why}</p>
        </article>)}
        </div>
        <aside id="subscribe" className="my-10 text-gray-300 leading-relaxed scroll-mt-24">
          <h2 className="text-xl font-bold text-white mb-2">Follow the Monday edition</h2>
          <p>We check trade publications each Monday and keep the previous issue up when there isn’t enough fresh coverage. Field checks are our suggestions, not publisher recommendations. Some original articles require a subscription.</p>
          <p className="mt-3">Copy <a className="underline text-amber-400" href="/brewbot/feed.xml">this RSS link</a> into your feed reader. No signup required.</p>
        </aside>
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
      </section>

      {showDonate && <DonateModal onClose={() => setShowDonate(false)} />}
    </>
  )
}
