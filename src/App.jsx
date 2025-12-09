import React from 'react'
import ReferenceViewTransitionDemo from './ReferenceViewTransitionDemo.jsx'

export default function App() {
  return (
    <div className="app">
      <h1>2. Reference - enter, exit, update, share</h1>
      <p>
        This example shows:
      </p>
      <ul>
        <li>enter / exit: when the wrapper is mounted/unmounted</li>
        <li>update: when content inside changes</li>
        <li>share: when two wrappers share the same <code>name</code> during a transition</li>
      </ul>
      <ReferenceViewTransitionDemo />
    </div>
  )
}
