import React, { useState } from 'react'

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(todo.text)
  const [confirm, setConfirm] = useState(false)

  function save() {
    const t = value.trim()
    if (!t) return
    onUpdate(t)
    setEditing(false)
  }

  return (
    <div className="flex items-center gap-3 p-3 rounded border border-slate-100 hover:shadow-sm">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={onToggle}
        className="w-4 h-4"
      />

      <div className="flex-1">
        {editing ? (
          <div className="flex gap-2">
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="flex-1 border rounded px-2 py-1"
            />
            <button onClick={save} className="px-3 py-1 bg-green-500 text-white rounded">Save</button>
            <button onClick={() => { setEditing(false); setValue(todo.text) }} className="px-3 py-1 bg-slate-200 rounded">Cancel</button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className={`break-words ${todo.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
              {todo.text}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button onClick={() => setEditing(true)} className="text-sm px-2 py-1 bg-yellow-100 rounded">Edit</button>

        {confirm ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-red-600">Confirm?</span>
            <button onClick={onDelete} className="px-2 py-1 bg-red-600 text-white rounded">Yes</button>
            <button onClick={() => setConfirm(false)} className="px-2 py-1 bg-slate-200 rounded">No</button>
          </div>
        ) : (
          <button onClick={() => setConfirm(true)} className="text-sm px-2 py-1 bg-red-100 rounded">Delete</button>
        )}
      </div>
    </div>
  )
}
