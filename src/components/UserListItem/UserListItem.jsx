import './UserListItem.css'

function UserListItem({ user, onIncrement, onDecrement, onDelete }) {
  return (
    <div className="user-list-item">
      <div className="user-list-avatar">{user.name.charAt(0).toUpperCase()}</div>
      <div className="user-list-info">
        <span className="user-list-name">{user.name}</span>
        <span className="user-list-age">{user.age} anos</span>
      </div>
      <div className="user-list-controls">
        <button className="btn btn-outline" onClick={onDecrement}>−</button>
        <button className="btn btn-primary" onClick={onIncrement}>+</button>
        {onDelete && (
          <button className="btn btn-danger" onClick={onDelete}>Excluir</button>
        )}
      </div>
    </div>
  )
}

export default UserListItem
