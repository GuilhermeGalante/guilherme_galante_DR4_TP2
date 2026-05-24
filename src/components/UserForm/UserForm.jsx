import { useState } from 'react'
import './UserForm.css'

function UserForm({ onAdd }) {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || age === '') return
    onAdd({ name: name.trim(), age: Number(age) })
    setName('')
    setAge('')
  }

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <input
        className="input-field"
        type="text"
        placeholder="Nome"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="input-field age-input"
        type="number"
        placeholder="Idade"
        min="0"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">INSERIR</button>
    </form>
  )
}

export default UserForm
