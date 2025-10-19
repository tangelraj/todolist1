import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList({ todos, onToggle, onUpdate, onDelete }) {
  if (!todos || todos.length === 0) {
    return <p className="mt-4 text-slate-500">No tasks to show.</p>
  }

  return (
    <ul className="mt-4 space-y-2">
      {todos.map((t) => (
        <li key={t.id}>
          <TodoItem
            todo={t}
            onToggle={() => onToggle(t.id)}
            onUpdate={(text) => onUpdate(t.id, text)}
            onDelete={() => onDelete(t.id)}
          />
        </li>
      ))}
    </ul>
  )
}
