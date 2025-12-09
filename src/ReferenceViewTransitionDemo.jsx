// ReferenceViewTransitionDemo.js
// This matches your screenshot example using React 19's experimental
// ViewTransition API.
import React, { ViewTransition, startTransition, useState } from 'react'

export default function ReferenceViewTransitionDemo() {
  const [showCard, setShowCard] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [shared, setShared] = useState(false)
  const sharedName = 'shared-card'

  function toggleCard() {
    startTransition(() => {
      setShowCard(prev => !prev) // enter / exit
    })
  }

  function toggleExpanded() {
    startTransition(() => {
      setExpanded(prev => !prev) // update
    })
  }

  function toggleShared() {
    startTransition(() => {
      setShared(prev => !prev) // share between two wrappers with same name
    })
  }

  return (
    <div className="reference-demo">
      <div className="controls">
        <button onClick={toggleCard}>
          {showCard ? 'Hide card (enter/exit)' : 'Show card (enter/exit)'}
        </button>

        <button onClick={toggleExpanded} disabled={!showCard}>
          Toggle size (update)
        </button>

        <button onClick={toggleShared} disabled={!showCard}>
          Toggle shared element view (share)
        </button>
      </div>

      <div className="views">
        {showCard && !shared && (
          <ViewTransition name={sharedName}>
            <div className={expanded ? 'card card-large' : 'card'}>
              <h3>Card view</h3>
              <p>Changes in size trigger an update animation.</p>
            </div>
          </ViewTransition>
        )}

        {showCard && shared && (
          <ViewTransition name={sharedName}>
            <div className="card card-fullscreen">
              <h3>Shared fullscreen view</h3>
              <p>This view shares the same name and animates from the card.</p>
            </div>
          </ViewTransition>
        )}
      </div>
    </div>
  )
}
