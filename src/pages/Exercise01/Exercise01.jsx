import { useState } from 'react'
import PageWrapper from '../../components/PageWrapper/PageWrapper.jsx'
import UserProfile from '../../components/UserProfile/UserProfile.jsx'

function Exercise01() {
  const [user, setUser] = useState({ name: 'Guilherme Galante', age: 25 })

  const increment = () => setUser((prev) => ({ ...prev, age: prev.age + 1 }))
  const decrement = () => setUser((prev) => ({ ...prev, age: Math.max(0, prev.age - 1) }))

  return (
    <PageWrapper exerciseNumber={1} title="useState — Usuário">
      <UserProfile user={user} onIncrement={increment} onDecrement={decrement} />
    </PageWrapper>
  )
}

export default Exercise01
