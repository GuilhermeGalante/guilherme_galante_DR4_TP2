import './UserProfile.css'

function UserProfile({ user, onIncrement, onDecrement }) {
  return (
    <div className="user-profile">
      <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
      <div className="user-info">
        <p className="user-name">{user.name}</p>
        <p className="user-age">{user.age} anos</p>
      </div>
      <div className="user-controls">
        <button className="btn btn-outline" onClick={onDecrement}>−</button>
        <button className="btn btn-primary" onClick={onIncrement}>+</button>
      </div>
    </div>
  )
}

export default UserProfile
