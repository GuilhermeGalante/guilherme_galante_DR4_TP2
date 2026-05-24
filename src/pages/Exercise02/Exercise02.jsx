import { useReducer } from 'react'
import PageWrapper from '../../components/PageWrapper/PageWrapper.jsx'
import UserProfile from '../../components/UserProfile/UserProfile.jsx'

const initialState = { name: 'Guilherme Galante', age: 25 }

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT_AGE':
      return { ...state, age: state.age + 1 }
    case 'DECREMENT_AGE':
      return { ...state, age: Math.max(0, state.age - 1) }
    default:
      return state
  }
}

function Exercise02() {
  const [user, dispatch] = useReducer(reducer, initialState)

  return (
    <PageWrapper exerciseNumber={2} title="useReducer — Usuário">
      <UserProfile
        user={user}
        onIncrement={() => dispatch({ type: 'INCREMENT_AGE' })}
        onDecrement={() => dispatch({ type: 'DECREMENT_AGE' })}
      />
    </PageWrapper>
  )
}

export default Exercise02
