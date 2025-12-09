# Reference ViewTransition Demo (React 19 example)

Vite + React application that implements your
**"2. Reference - enter, exit, update, share"** example.

It uses the experimental `ViewTransition` API that ships with the React 19
canary builds (`react@canary`, `react-dom@canary`). The component is in:

- `src/ReferenceViewTransitionDemo.jsx`

## What this demo shows

- Enter/exit: a wrapper mounts/unmounts while wrapped in `ViewTransition` so it animates in/out.
- Update: the same wrapped element changes size, triggering an in-place transition.
- Share: two different wrappers reuse the same `name` so the smaller card morphs into a fullscreen view.

Key snippets:

```jsx
import { ViewTransition, startTransition, useState } from 'react'

// Enter / exit
const toggleCard = () => {
  startTransition(() => setShowCard(prev => !prev))
}

// Update
{showCard && !shared && (
  <ViewTransition name="shared-card">
    <div className={expanded ? 'card card-large' : 'card'}>…</div>
  </ViewTransition>
)}

// Share
{showCard && shared && (
  <ViewTransition name="shared-card">
    <div className="card card-fullscreen">…</div>
  </ViewTransition>
)}
```

## Install & run

```bash
npm install
npm run dev
```

Then open the URL that Vite prints to the terminal (usually http://localhost:5173).

## Notes

- Uses the React canary build so `ViewTransition` is available from `'react'` and runs without shims.
- For browsers without View Transitions, the UI still works but transitions will fall back to default rendering.
