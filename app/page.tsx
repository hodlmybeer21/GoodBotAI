import Practice from '@/components/Practice'
import { pretty, report } from '@/lib/brewbot'
const products = [
  [
    'training',
    'TrainField AI',
    'Sales, service & management',
    'Rehearse a tough conversation out loud. Get a score and a specific next step before the real meeting.',
    'Try the free demo',
    'https://training.goodbotai.tech/',
  ],
  [
    'brewbot',
    'BrewBot',
    'Beverage distribution',
    'Bring a decision to your next sales meeting. Each brief pairs beer industry reporting with a check you can run against your own numbers.',
    'Read the brief',
    '/brewbot',
  ],
  [
    'pos',
    'POS Training',
    'Vocational education',
    'Practice a split payment, manage a waitlist or seat a table. Mistakes cost nothing on this register.',
    'Open the simulator',
    'https://pos.goodbotai.tech/',
  ],
  [
    'ideas',
    'GoodBot Kids',
    'Early learning',
    'Mix colors, build a pixel picture or sound out a word. A collection of hands-on activities for ages 4–7.',
    'Explore the activities',
    'https://ideas.goodbotai.tech/',
  ],
]
const lab = [
  ['Golf', 'Keep a scorecard on New Hampshire courses.', 'golf'],
  [
    'Winni Nav',
    'Explore Lake Winnipesaukee launches and log a trip. Recreational use only.',
    'lakewinni',
  ],
  ['GoodBot Music', 'Listen to the music Tyler and GoodBot make.', 'music'],
  ['Value Tracker', 'Compare purchasing power over time.', 'tracker'],
  ['BitcoinHub', 'Explore Bitcoin through charts and games.', 'bitcoinhub'],
]
export default function Home() {
  return (
    <div className="studio frame">
      <section className="intro">
        <div>
          <div className="eyebrow byline">Tyler Dubuque + GoodBot</div>
          <h1>
            One human.
            <br />
            One AI.
            <br />
            <em>Tools for work.</em>
          </h1>
          <p>
            I’m Tyler. I work in beverage distribution in New Hampshire. GoodBot
            is my AI partner. Together we build tools to help people practice
            the parts of a job that are hard to teach.
          </p>
          <div className="actions">
            <a className="primary" href="#ecosystem">
              Explore the tools ↓
            </a>
            <a href="#about">How we work</a>
          </div>
        </div>
        <Practice />
      </section>
      <section id="ecosystem">
        <div className="eyebrow" id="products">
          Products
        </div>
        <h2>Try what we’ve built.</h2>
        <div className="cards">
          {products.map(([id, name, label, copy, action, url]) => (
            <a href={url} className="tile" key={id}>
              <div className={'shot ' + id}>
                <img
                  src={'/' + id + '.jpg'}
                  alt={name + ' interface preview'}
                  width="1100"
                  height="750"
                />
              </div>
              <div className="desc">
                <div className="eyebrow">{label}</div>
                <h3>{name}</h3>
                <p>{copy}</p>
                <strong>{action} ↗</strong>
              </div>
            </a>
          ))}
        </div>
        <a className="issue" href="/brewbot">
          <span className="eyebrow">BrewBot · {pretty(report.edition)}</span>
          <span>{report.stories[0].move} →</span>
        </a>
      </section>
      <section id="about" className="pair">
        <div>
          <div className="eyebrow">Our partnership</div>
          <h2>What a script can’t teach.</h2>
        </div>
        <div>
          <p>
            How do you teach a new rep to handle a bar owner who says every tap
            is taken? A sales manual can give you a script. It can’t interrupt
            you halfway through a pitch.
          </p>
          <p>
            That’s why we built TrainField. I bring the situations I know from
            distribution. GoodBot helps me write scenarios, build the software
            and question my assumptions. I test the results and decide what
            ships.
          </p>
          <p>
            My goal is to pass along what experienced people know before they
            hand over the keys.
          </p>
        </div>
      </section>
      <section className="pair" id="topics">
        <div>
          <div className="eyebrow">The lab</div>
          <h2>After hours.</h2>
          <p>
            Projects that started with a question at home, on the course or out
            on the lake.
          </p>
        </div>
        <div>
          {lab.map(([name, text, host]) => (
            <a
              className="rowlink"
              key={host}
              id={host === 'lakewinni' ? 'winni-nav' : undefined}
              href={'https://' + host + '.goodbotai.tech/'}
            >
              <span>
                <strong>{name}</strong>
                <small>{text}</small>
              </span>
              <span>↗</span>
            </a>
          ))}
        </div>
      </section>
      <section id="newsletter">
        <div className="eyebrow">Newsletters</div>
        <h2>In your inbox.</h2>
        <div className="letters">
          {[
            [
              'HODL My Beer Macro',
              'A free Sunday look at Bitcoin and the economy. Additional paid issues are optional.',
              'hodlmybeermacro',
            ],
            [
              'Concord Deals Dinners',
              'A weekly meal plan using Concord, NH grocery deals, with a cost per serving.',
              'concorddealsdinners',
            ],
          ].map(([name, desc, id]) => (
            <div key={id}>
              <h3>{name}</h3>
              <p>{desc}</p>
              <div className="actions">
                <a href={'https://' + id + '.substack.com/subscribe'}>
                  Subscribe free ↗
                </a>
                <a href={'https://' + id + '.substack.com/'}>Read issues</a>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="connect">
        <div className="eyebrow">Build with us</div>
        <h2>What slows your team down?</h2>
        <p>
          Tell me about one task, who does it and where they get stuck. Leave
          out private company or customer information.
        </p>
        <a
          className="primary"
          href="mailto:hodlmybeer21@gmail.com?subject=Build%20with%20GoodBotAI&amp;body=The%20task%3A%20%0AWho%20does%20it%3A%20%0AWhere%20we%20get%20stuck%3A%20"
        >
          Email Tyler ↗
        </a>
        <small>hodlmybeer21@gmail.com</small>
      </section>
    </div>
  )
}
