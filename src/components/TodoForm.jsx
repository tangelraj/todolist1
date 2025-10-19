import React, { useState } from 'react'

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('')

  function submit(e) {
    e.preventDefault()
    const t = text.trim()
    if (!t) return
    onAdd(t)
    setText('')
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300"
        placeholder="Add a new task..."
      />
      <button
        type="submit"
        className="bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700"
      >
        Add
      </button>
    </form>
  )
}
