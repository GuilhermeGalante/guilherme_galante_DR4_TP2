import { useReducer } from 'react'
import PageWrapper from '../../components/PageWrapper/PageWrapper.jsx'
import UserForm from '../../components/UserForm/UserForm.jsx'
import UserListItem from '../../components/UserListItem/UserListItem.jsx'
import '../Exercise03/Exercise03.css'

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_USER':
      return [...state, { id: Date.now(), ...action.payload }]
    case 'INCREMENT_AGE':
      return state.map((u) => u.id === action.id ? { ...u, age: u.age + 1 } : u)
    case 'DECREMENT_AGE':
      return state.map((u) => u.id === action.id ? { ...u, age: Math.max(0, u.age - 1) } : u)
    case 'DELETE_USER':
      return state.filter((u) => u.id !== action.id)
    default:
      return state
  }
}

function Exercise04() {
  const [users, dispatch] = useReducer(reducer, [])

  return (
    <PageWrapper exerciseNumber={4} title="Lista de Usuários com Exclusão">
      <UserForm onAdd={(user) => dispatch({ type: 'ADD_USER', payload: user })} />
      <div className="user-list">
        {users.length === 0 && (
          <p className="empty-message">Nenhum usuário adicionado.</p>
        )}
        {users.map((user) => (
          <UserListItem
            key={user.id}
            user={user}
            onIncrement={() => dispatch({ type: 'INCREMENT_AGE', id: user.id })}
            onDecrement={() => dispatch({ type: 'DECREMENT_AGE', id: user.id })}
            onDelete={() => dispatch({ type: 'DELETE_USER', id: user.id })}
          />
        ))}
      </div>
    </PageWrapper>
  )
}

export default Exercise04
