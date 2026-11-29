'use client'

import { useState } from 'react'
import Link from 'next/link'
import DonateModal from '@/components/DonateModal'

export default function Home() {
  const [showDonate, setShowDonate] = useState(false)

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center px-4 sm:px-6 pt-20 pb-24 sm:pb-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-brand-400/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-500/10 border border-brand-500/30 rounded-full text-brand-400 text-sm font-medium mb-8">
            <span>🤖</span>
            <span>Human + AI, building together</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-6 leading-tight">
            I have an AI agent.<br />
            <span className="text-brand-400 glow">I talk to it daily.</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto px-4">
            The companies my family and neighbors built are about to change hands. I'm using AI to help bridge that gap before it lands on the next owners' desks unprepared — and to give the next generation a real shot at running them better.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
            <a href="#ecosystem" className="px-6 sm:px-8 py-3 sm:py-4 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors text-center">
              See what we built
            </a>
            <Link href="/#about" className="px-6 sm:px-8 py-3 sm:py-4 border border-white/20 hover:border-white/40 rounded-xl font-semibold transition-colors text-center">
              How this works
            </Link>
          </div>
        </div>
      </section>

      {/* Products: HODL My Beer Macro + Concord Deals Dinners */}
      <section id="products" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-sm font-semibold text-brand-400 uppercase tracking-widest mb-4 text-center">Now Available</h2>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-12 text-center">Weekly research and meal plans</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-orange-900/30 to-dark-700 rounded-2xl border border-orange-500/20 p-6 sm:p-8 flex flex-col">
              <span className="text-4xl mb-4 block">₿</span>
              <h4 className="font-bold text-xl mb-3 text-orange-400">HODL My Beer Macro</h4>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-1">
                A free weekly Bitcoin cycle and macro research brief. Get the Sunday wrap free. Paid Wednesday brief and Friday digest are $8/mo or $80/yr.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="https://hodlmybeermacro.substack.com/subscribe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors text-center"
                >
                  Get the free Sunday wrap
                </a>
                <a
                  href="https://hodlmybeermacro.substack.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 text-sm font-medium hover:text-orange-300 text-center sm:text-left"
                >
                  Read issues →
                </a>
              </div>
            </div>
            <div className="bg-gradient-to-br from-emerald-900/30 to-dark-700 rounded-2xl border border-emerald-500/20 p-6 sm:p-8 flex flex-col">
              <span className="text-4xl mb-4 block">🛒</span>
              <h4 className="font-bold text-xl mb-3 text-emerald-400">Concord Deals Dinners</h4>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-1">
                A free weekly meal plan built from this week&apos;s Concord, NH grocery flyer deals, with cost per serving.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="https://concorddealsdinners.substack.com/subscribe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors text-center"
                >
                  Get it free
                </a>
                <a
                  href="https://concorddealsdinners.substack.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 text-sm font-medium hover:text-emerald-300 text-center sm:text-left"
                >
                  Read latest →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Boots on the Ground: Winni Nav */}
      <section id="winni-nav" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center bg-gradient-to-br from-cyan-900/20 to-dark-700 rounded-2xl border border-cyan-500/20 p-6 sm:p-10">
            <div className="md:col-span-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-xs font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                </span>
                <span>Currently on the lake — July 2026</span>
              </div>
              <h2 className="text-sm font-semibold text-cyan-300 uppercase tracking-widest mb-3">Boots on the Ground</h2>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-tight">
                <span className="mr-2">🧭</span>Winni Nav
              </h3>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
                A Garmin-style GPS HUD for Lake Winnipesaukee — built because I needed it. Live position (phone GPS, ~3 m accuracy), speed and heading, every public boat launch, crowdsourced buoys and hazards, NH GRANIT bathymetry (reference only), and one-tap trip logging with GPX export. Open it in Chrome on the boat. It runs in your pocket.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://lakewinni.goodbotai.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-xl transition-colors text-center"
                >
                  Open Winni Nav →
                </a>
                <a
                  href="https://lakewinni.goodbotai.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border border-white/20 hover:border-cyan-400/40 rounded-xl font-semibold transition-colors text-center text-gray-200"
                >
                  lakewinni.goodbotai.tech
                </a>
              </div>
              <p className="text-gray-500 text-xs mt-4">
                Built in a day. The point isn't the app — it's that a Millennial can ship a GPS HUD solo, then actually use it on the family lake. That's the Boomer-to-Millennial handoff in miniature.
              </p>
            </div>
            <div className="md:col-span-2">
              <div className="bg-dark-900/70 rounded-2xl border border-cyan-500/20 p-5 shadow-xl">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span className="font-mono">lakewinni.goodbotai.tech</span>
                  <span className="px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 font-mono">v1.3</span>
                </div>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-300 mt-0.5">●</span>
                    <span>Live GPS dot — speed, heading, accuracy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-300 mt-0.5">●</span>
                    <span>18+ NH public boat launches</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-300 mt-0.5">●</span>
                    <span>Crowdsourced buoys + hazards</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-300 mt-0.5">●</span>
                    <span>NH GRANIT bathymetry (ref only)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-300 mt-0.5">●</span>
                    <span>Trip logging + GPX export</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-300 mt-0.5">●</span>
                    <span>Bridges &amp; clearance layer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-300 mt-0.5">●</span>
                    <span>🆘 Where-am-I rescue helper</span>
                  </li>
                </ul>
                <div className="mt-4 pt-3 border-t border-white/5 text-xs text-gray-500 italic">
                  Recreation aid — defer to the Bizer chart for navigation.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured: What Human + AI Can Ship */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-dark-800/50 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-sm font-semibold text-brand-400 uppercase tracking-widest mb-4 text-center">Built in Weeks, Not Months</h2>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-12 text-center">What Human + AI Can Actually Ship</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-brand-900/30 to-dark-700 rounded-2xl border border-brand-500/20 p-8">
              <span className="text-4xl mb-4 block">🖥️</span>
              <h4 className="font-bold text-xl mb-3 text-brand-400">POS Training System</h4>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                A full retail POS + restaurant host training simulator. 105 products, 4 payment types, visual restaurant floor plan with 21 tables, waitlist management, and a course-by-course ordering system. Built in days for vocational education programs — free for special needs training.
              </p>
              <a href="https://pos.goodbotai.tech" target="_blank" rel="noopener noreferrer" className="text-brand-400 text-sm font-medium hover:text-brand-300">Try it →</a>
            </div>
            <div className="bg-gradient-to-br from-purple-900/30 to-dark-700 rounded-2xl border border-purple-500/20 p-8">
              <span className="text-4xl mb-4 block">🎮</span>
              <h4 className="font-bold text-xl mb-3 text-purple-400">GoodBot Kids</h4>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                An interactive learning platform for ages 4–7. Color Lab, Pixel Canvas, Math Lab, Syllable Scooper, Mad Libs, and ReadAlong. Built with a human+AI team in an afternoon.
              </p>
              <a href="https://ideas.goodbotai.tech" target="_blank" rel="noopener noreferrer" className="text-purple-400 text-sm font-medium hover:text-purple-300">Explore →</a>
            </div>
            <div className="bg-gradient-to-br from-green-900/30 to-dark-700 rounded-2xl border border-green-500/20 p-8">
              <span className="text-4xl mb-4 block">🎯</span>
              <h4 className="font-bold text-xl mb-3 text-green-400">TrainField AI</h4>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                AI-powered sales training simulator for beverage distribution teams. Practice real conversations with a live AI persona — deal stages, difficulty levels, custom scenarios built by managers. Tracks rep progress with detailed coaching scores per session.
              </p>
              <a href="https://training.goodbotai.tech" target="_blank" rel="noopener noreferrer" className="text-green-400 text-sm font-medium hover:text-green-300">Try it →</a>
            </div>
            <div className="bg-gradient-to-br from-emerald-900/30 to-dark-700 rounded-2xl border border-emerald-500/20 p-8">
              <span className="text-4xl mb-4 block">⛳</span>
              <h4 className="font-bold text-xl mb-3 text-emerald-400">GoodBot Golf</h4>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                NH golf course tracker — 132 courses mapped with 17,000+ OSM features (fairways, greens, bunkers, tees). Per-hole shot log with club distance tracking, club bag with user-managed distances, trip/round scoring, and offline-first localStorage persistence. Built solo with an AI agent.
              </p>
              <a href="https://golf.goodbotai.tech" target="_blank" rel="noopener noreferrer" className="text-emerald-400 text-sm font-medium hover:text-emerald-300">Play →</a>
            </div>
          </div>
          <p className="text-center text-gray-500 text-sm mt-8">
            Every project on this site was built with an AI agent as a genuine collaborator — not a chatbot, not a toy. A working partner.
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div>
            <h2 className="text-sm font-semibold text-brand-400 uppercase tracking-widest mb-4">About</h2>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Tyler + GoodBot</h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                I'm Tyler. I work in the trades — distribution, beer, inventory — and I'm obsessed with one question: <em>what happens when the generation running these companies hands them off?</em>
              </p>
              <p>
                Most Boomer-owned businesses weren't built for digital. They were built for relationships, hustle, and showing up. That worked. But when they transfer, the next owners inherit systems, customers, and workflows that don't speak the same language as the world they're operating in. AI is how we close that gap without losing what made them work.
              </p>
              <p>
                GoodBot is my AI agent. Not a chatbot — a working partner. It researches, drafts, builds, reminds me, and pushes back when I'm wrong. Together we're documenting what human + AI can actually ship: the apps, the workflows, and the operator mindset that makes the next decade navigable.
              </p>
            </div>
            <div className="mt-8 p-4 bg-dark-700 rounded-xl border border-white/10">
              <p className="text-sm text-gray-400 mb-2">Currently</p>
              <div className="flex flex-wrap gap-2">
                {['Technology Innovator', 'Boomer → Millennial Bridge', 'AI Collaborator', 'Side Income Builder'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-brand-500/10 border border-brand-500/30 rounded-full text-brand-400 text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-dark-700 rounded-2xl border border-white/10 p-8 glow-box">
            <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
              <span className="text-2xl">🎯</span> The Thesis
            </h4>
            <div className="space-y-4">
              {[
                { icon: '🔄', text: 'The economy is restructuring. AI is the steam engine of our era — except it moves 100x faster.' },
                { icon: '🤖', text: 'The people who learn to work with AI agents will compound their skills. Everyone else will be competing with them.' },
                { icon: '📈', text: 'Side income isn\'t about hustle. It\'s about building systems that work while you sleep.' },
                { icon: '🏗️', text: 'The best time to position yourself was 5 years ago. The second best time is right now — before the shift is obvious.' },
                { icon: '🔁', text: 'The handoff is coming. Boomer-owned businesses are about to transfer to millennial operators. Most aren\'t ready. AI is how we close that gap.' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex gap-3 text-gray-300 text-sm leading-relaxed">
                  <span className="text-xl flex-shrink-0">{icon}</span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section id="ecosystem" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-sm font-semibold text-brand-400 uppercase tracking-widest mb-4 text-center">Built by Tyler + GoodBot</h2>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-16 text-center">The Full Ecosystem</h3>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <a href="https://pos.goodbotai.tech" target="_blank" rel="noopener noreferrer"
              className="group bg-dark-700 rounded-xl border border-white/10 p-6 hover:border-brand-500/40 transition-all hover:-translate-y-1">
              <span className="text-3xl mb-4 block">🖥️</span>
              <h4 className="font-bold text-lg mb-2 group-hover:text-brand-400 transition-colors">POS Training System</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">Retail POS + Restaurant Host training for vocational education. 105 products, cash/card/gift/split payments, visual floor plan, waitlist management. Built free for special needs vocational training programs.</p>
              <p className="text-brand-400 text-xs font-medium">pos.goodbotai.tech →</p>
            </a>
            <a href="https://ideas.goodbotai.tech" target="_blank" rel="noopener noreferrer"
              className="group bg-dark-700 rounded-xl border border-white/10 p-6 hover:border-brand-500/40 transition-all hover:-translate-y-1">
              <span className="text-3xl mb-4 block">🎮</span>
              <h4 className="font-bold text-lg mb-2 group-hover:text-brand-400 transition-colors">GoodBot Kids</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">Interactive learning activities for ages 4–7. Color Lab, Pixel Canvas, Math Lab, Syllable Scooper, Mad Libs, ReadAlong, and more.</p>
              <p className="text-brand-400 text-xs font-medium">ideas.goodbotai.tech →</p>
            </a>
            <a href="https://music.goodbotai.tech" target="_blank" rel="noopener noreferrer"
              className="group bg-dark-700 rounded-xl border border-white/10 p-6 hover:border-brand-500/40 transition-all hover:-translate-y-1">
              <span className="text-3xl mb-4 block">🎵</span>
              <h4 className="font-bold text-lg mb-2 group-hover:text-brand-400 transition-colors">GoodBot Music</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">Personal music streaming app — upload your own tracks, build playlists, stream anywhere. Featured songs include Harper & Stella, Living Room Safari, and Cats at the Beach.</p>
              <p className="text-brand-400 text-xs font-medium">music.goodbotai.tech →</p>
            </a>
            <a href="https://tracker.goodbotai.tech" target="_blank" rel="noopener noreferrer"
              className="group bg-dark-700 rounded-xl border border-white/10 p-6 hover:border-brand-500/40 transition-all hover:-translate-y-1">
              <span className="text-3xl mb-4 block">📊</span>
              <h4 className="font-bold text-lg mb-2 group-hover:text-brand-400 transition-colors">Value Tracker</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">Purchasing power parity tool — see how everyday items cost in USD, Gold, and Bitcoin. Data going back to 1970. See what a home really costs in real terms.</p>
              <p className="text-brand-400 text-xs font-medium">tracker.goodbotai.tech →</p>
            </a>
            <a href="https://bitcoinhub.goodbotai.tech" target="_blank" rel="noopener noreferrer"
              className="group bg-dark-700 rounded-xl border border-white/10 p-6 hover:border-brand-500/40 transition-all hover:-translate-y-1">
              <span className="text-3xl mb-4 block">₿</span>
              <h4 className="font-bold text-lg mb-2 group-hover:text-brand-400 transition-colors">BitcoinHub</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">13 interactive Bitcoin education games, live analytics dashboard, real-time BTC market data, whale tracking, and a trading cockpit with 14 live feeds.</p>
              <p className="text-brand-400 text-xs font-medium">bitcoinhub.goodbotai.tech →</p>
            </a>
            <a href="https://training.goodbotai.tech" target="_blank" rel="noopener noreferrer"
              className="group bg-dark-700 rounded-xl border border-white/10 p-6 hover:border-green-500/40 transition-all hover:-translate-y-1">
              <span className="text-3xl mb-4 block">🎯</span>
              <h4 className="font-bold text-lg mb-2 group-hover:text-green-400 transition-colors">TrainField AI</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">AI sales training simulator for beverage distribution teams. Practice with deal stages, difficulty levels, and custom manager-built personas. Track progress with coaching scores and drill recommendations.</p>
              <p className="text-green-400 text-xs font-medium">training.goodbotai.tech →</p>
            </a>


            <Link href="/brewbot" className="group bg-dark-700 rounded-xl border border-white/10 p-6 hover:border-amber-500/40 transition-all hover:-translate-y-1">
              <span className="text-3xl mb-4 block">🍺</span>
              <h4 className="font-bold text-lg mb-2 group-hover:text-amber-400 transition-colors">BrewBot</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">Beer industry intelligence delivered every Monday. NBWA BPI, craft closures, M&A, tariffs — the distributor operator perspective.</p>
              <p className="text-amber-400 text-xs font-medium">goodbotai.tech/brewbot →</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section id="topics" className="py-16 sm:py-24 px-4 sm:px-6 bg-dark-800/50 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-sm font-semibold text-brand-400 uppercase tracking-widest mb-4 text-center">What This Covers</h2>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-16 text-center">The Intersections That Matter</h3>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: '📊',
                title: 'AI in Distribution Ops',
                desc: 'Watching AI agents get installed into WMS systems in real time. What works, what fails, what it means for your job — and your business.',
                tags: ['#distribution', '#WMS', '#AIagents'],
              },
              {
                icon: '📈',
                title: 'Side Income Systems',
                desc: 'Building income streams that don\'t trade time for money. Digital products, leverage, and the operator mindset that makes the difference.',
                tags: ['#sideincome', '#digitalproducts', '#leverage'],
              },
              {
                icon: '⚙️',
                title: 'AI Tooling & Automation',
                desc: 'What I\'m actually using. What saves time. What doesn\'t. AI agents, scripts, workflows — the boring stuff that compounds.',
                tags: ['#AItools', '#automation', '#productivity'],
              },
              {
                icon: '₿',
                title: 'Hard Assets / Bitcoin',
                desc: 'Not a maximalist — just someone who understands why fixed-supply assets make sense in an inflating currency world. Stacking sats, dollar cost averaging.',
                tags: ['#Bitcoin', '#hardassets', '#stacksats'],
              },
              {
                icon: '🏭',
                title: 'Boomer Business Transitions',
                desc: 'Boomer-owned distribution and trades companies are about to transfer to millennial operators. Most aren\'t ready — systems, customers, and workflows that don\'t speak digital. Modernizing that handoff is the opportunity.',
                tags: ['#succession', '#ops', '#modernization'],
              },
              {
                icon: '🤝',
                title: 'Human + AI Collaboration',
                desc: 'What does actually working with an AI agent look like day to day? The wins, the failures, the workflows that stick.',
                tags: ['#AIcollaboration', '#workflows', '#operators'],
              },
            ].map(({ icon, title, desc, tags }) => (
              <div key={title} className="bg-dark-700 rounded-xl border border-white/10 p-6 hover:border-brand-500/30 transition-colors">
                <span className="text-3xl mb-4 block">{icon}</span>
                <h4 className="font-bold text-lg mb-2">{title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{desc}</p>
                <div className="flex flex-wrap gap-1">
                  {tags.map(tag => (
                    <span key={tag} className="text-xs text-brand-400/70">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter — HODL My Beer Macro is the site signup */}
      <section id="newsletter" className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-4xl mb-6 block">📬</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">HODL My Beer Macro</h2>
          <p className="text-gray-400 mb-8 sm:mb-10 leading-relaxed text-sm sm:text-base px-2">
            A free weekly Bitcoin cycle and macro research brief. Get the Sunday wrap free. Paid Wednesday brief and Friday digest are $8/mo or $80/yr.
          </p>
          <p className="text-gray-500 text-xs mb-6">or support this work → <a href="#support" className="text-brand-400 hover:text-brand-300 transition-colors">See ways to contribute</a></p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center px-4 sm:px-0">
            <a
              href="https://hodlmybeermacro.substack.com/subscribe"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-3 sm:py-4 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors text-center"
            >
              Get the free Sunday wrap
            </a>
            <a
              href="https://hodlmybeermacro.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 sm:px-8 py-3 sm:py-4 border border-white/20 hover:border-white/40 rounded-xl font-semibold transition-colors text-center"
            >
              Read issues
            </a>
          </div>
        </div>
      </section>

      {/* Connect */}
      <section id="connect" className="py-16 sm:py-24 px-4 sm:px-6 bg-dark-800/50 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Let's Connect</h2>
          <p className="text-gray-400 mb-8 sm:mb-12 leading-relaxed text-sm sm:text-base">
            Found something useful? Have a question? Reach out.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto px-4 sm:px-0">
            <a href="https://x.com/Hodlmybeer21" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 bg-dark-700 border border-white/10 rounded-xl hover:border-brand-500/40 transition-colors">
              <span className="text-2xl">𝕏</span>
              <div className="text-left">
                <div className="font-semibold text-sm">X / Twitter</div>
                <div className="text-xs text-gray-400">@Hodlmybeer21</div>
              </div>
            </a>
            <a href="mailto:hodlmybeer21@gmail.com"
              className="flex items-center gap-3 p-4 bg-dark-700 border border-white/10 rounded-xl hover:border-brand-500/40 transition-colors">
              <span className="text-2xl">📧</span>
              <div className="text-left">
                <div className="font-semibold">Email</div>
                <div className="text-xs text-gray-400">hodlmybeer21@gmail.com</div>
              </div>
            </a>
          </div>

          {/* Support CTA */}
          <div id="support" className="mt-8 pt-8 border-t border-white/10">
            <p className="text-gray-500 text-xs mb-4 uppercase tracking-widest">Support this work</p>
            <button
              onClick={() => setShowDonate(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-orange-500/10 border border-orange-500/30 rounded-xl hover:border-orange-500/60 transition-colors text-orange-400 text-sm font-medium cursor-pointer">
              <span>₿</span> Send Bitcoin
            </button>
            <p className="text-gray-600 text-xs mt-3">Your support keeps this project alive and free.</p>
          </div>
        </div>
      </section>

      {showDonate && <DonateModal onClose={() => setShowDonate(false)} />}
    </>
  )
}
