import { useState, useReducer } from 'react'
import PageWrapper from '../../components/PageWrapper/PageWrapper.jsx'
import TodoItem from '../../components/TodoItem/TodoItem.jsx'
import '../Exercise05/Exercise05.css'

function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now(), text: action.payload, completed: false }]
    case 'REMOVE':
      return state.filter((item) => item.id !== action.id)
    case 'TOGGLE':
      return state.map((item) =>
        item.id === action.id ? { ...item, completed: !item.completed } : item
      )
    default:
      return state
  }
}

function Exercise06() {
  const [input, setInput] = useState('')
  const [todos, dispatch] = useReducer(todoReducer, [])

  const handleAdd = () => {
    if (!input.trim()) return
    dispatch({ type: 'ADD', payload: input.trim() })
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <PageWrapper exerciseNumber={6} title="To Do List — Conclusão">
      <div className="todo-input-row">
        <input
          className="input-field"
          type="text"
          placeholder="Digite uma nova tarefa..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="btn btn-primary" onClick={handleAdd}>Adicionar</button>
      </div>
      <ul className="todo-list">
        {todos.length === 0 && (
          <p className="empty-message">Nenhuma tarefa adicionada.</p>
        )}
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onRemove={() => dispatch({ type: 'REMOVE', id: todo.id })}
            onToggle={() => dispatch({ type: 'TOGGLE', id: todo.id })}
          />
        ))}
      </ul>
    </PageWrapper>
  )
}

export default Exercise06
