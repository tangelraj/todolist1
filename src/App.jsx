import React, { useState, useMemo } from 'react'
import useLocalStorage from './hooks/useLocalStorage'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import './index.css'

const FILTERS = {
  all: () => true,
  active: (t) => !t.completed,
  completed: (t) => t.completed,
}

export default function App() {
  const [todos, setTodos] = useLocalStorage('todos', [])
  const [filter, setFilter] = useState('all')

  function addTodo(text) {
    const newTodo = { id: Date.now(), text, completed: false }
    setTodos([newTodo, ...todos])
  }

  function updateTodo(id, newText) {
    setTodos(todos.map(t => (t.id === id ? { ...t, text: newText } : t)))
  }

  function toggleTodo(id) {
    setTodos(todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  function deleteTodo(id) {
    setTodos(todos.filter(t => t.id !== id))
  }

  const filtered = useMemo(() => todos.filter(FILTERS[filter]), [todos, filter])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-sky-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-semibold text-slate-800 mb-4">Todo List</h1>

        <TodoForm onAdd={addTodo} />

        <div className="flex items-center gap-2 mt-4">
          <button
            className={`px-3 py-1 rounded ${filter === 'all' ? 'bg-sky-500 text-white' : 'bg-slate-100'}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`px-3 py-1 rounded ${filter === 'active' ? 'bg-sky-500 text-white' : 'bg-slate-100'}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button
            className={`px-3 py-1 rounded ${filter === 'completed' ? 'bg-sky-500 text-white' : 'bg-slate-100'}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
          <div className="ml-auto text-sm text-slate-500">{filtered.length} items</div>
        </div>

        <TodoList
          todos={filtered}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />
      </div>
    </div>
  )
}
