'use client'
import { useState } from 'react'
const choices = [
  [
    '“Which tap is moving the slowest?”',
    'You asked about the business first. Now find out what the owner would need to see to give you a two-week trial.',
  ],
  [
    '“Our new lager is selling everywhere.”',
    'The owner still has to pull another beer. Ask what sells on a slow Tuesday at this bar.',
  ],
]
export default function Practice() {
  const [answer, pick] = useState<number | null>(null)
  return (
    <section id="practice" aria-label="TrainField sample exercise">
      <div className="eyebrow split">
        <span>TrainField AI</span>
        <span>Sample round</span>
      </div>
      <div className="wave" aria-hidden="true">
        {Array.from({ length: 65 }, (_, i) => (
          <i
            key={i}
            style={{
              height: `${6 + Math.abs(Math.sin(i * 0.48) * Math.cos(i * 0.19)) * Math.sin((i / 65) * Math.PI) * 88}%`,
              animationDelay: `-${i * 0.14}s`,
            }}
          />
        ))}
      </div>
      <div className="eyebrow">Bar owner</div>
      <blockquote>
        “My taps are full. Why should your beer get a line?”
      </blockquote>
      {answer === null ? (
        <>
          <p>Pick your opening line.</p>
          {choices.map(([text], i) => (
            <button className="reply" key={text} onClick={() => pick(i)}>
              {text}
              <span>→</span>
            </button>
          ))}
        </>
      ) : (
        <>
          <div role="status">
            <strong>Coaching note</strong>
            <p>{choices[answer][1]}</p>
          </div>
          <div className="split">
            <button id="again" onClick={() => pick(null)}>
              Try again
            </button>
            <a href="https://training.goodbotai.tech/">Practice out loud ↗</a>
          </div>
        </>
      )}
    </section>
  )
}
