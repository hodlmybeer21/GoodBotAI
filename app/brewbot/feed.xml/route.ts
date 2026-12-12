import {report,url} from '@/lib/brewbot'
function xml(s:string){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
export function GET(){
  const items = report.stories.map(s=>`<item><title>${xml(s.move)}</title><link>${xml(s.link)}</link><guid isPermaLink="false">${xml(s.link)}</guid><description>${xml(s.source+': '+s.title+' — '+s.why)}</description></item>`).join('')
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>BrewBot | Distributor Brief</title><link>${url}</link><description>Beer wholesale field notes • ${report.edition}</description>${items}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}})
}
