import './TodoItem.css'

function TodoItem({ todo, onRemove, onToggle }) {
  return (
    <li className={`todo-item ${todo.completed ? 'todo-item--completed' : ''}`}>
      {onToggle && (
        <button
          className={`todo-toggle-btn ${todo.completed ? 'todo-toggle-btn--done' : ''}`}
          onClick={onToggle}
          title={todo.completed ? 'Desmarcar' : 'Concluir'}
        >
          {todo.completed ? '✓' : '○'}
        </button>
      )}
      <span className="todo-text">{todo.text}</span>
      <button className="btn btn-danger todo-remove-btn" onClick={onRemove}>
        Excluir
      </button>
    </li>
  )
}

export default TodoItem
