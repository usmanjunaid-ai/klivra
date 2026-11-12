import { Fragment } from 'react'

// Splits a string into words that slide up from a mask, one after another.
// `start` is the index of the first word, so several <Words> in one heading keep a single rhythm.
export default function Words({ text, start = 0, step = 55 }) {
  return text.split(' ').map((w, i) => (
    <Fragment key={`${w}-${i}`}>
      <span className="word" aria-hidden="true">
        <span className="word-in" style={{ animationDelay: `${(start + i) * step}ms` }}>{w}</span>
      </span>{' '}
    </Fragment>
  ))
}
