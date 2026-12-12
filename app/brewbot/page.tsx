import type { Metadata } from 'next'
import BrewBotClient from './BrewBotClient'
import { report, url } from '@/lib/brewbot'
export const metadata: Metadata = {
  title: 'BrewBot — Weekly Beer Distributor Brief | GoodBotAI',
  description: 'Beer trade reporting paired with practical checks for wholesale sales, purchasing and operations teams. Read the latest edition or follow the free RSS feed.',
  alternates: {canonical:url,types:{'application/rss+xml':url+'/feed.xml'}},
}
export const dynamic = 'force-dynamic'
export default function BrewBot() {
  const article = {'@context':'https://schema.org','@type':'Article',headline:report.stories[0].move,datePublished:report.edition,url,author:{'@type':'Organization',name:'GoodBotAI'},citation:report.stories.map(s=>s.link)}
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(article).replace(/</g,'\\u003c')}}/><BrewBotClient report={report}/></>
}
