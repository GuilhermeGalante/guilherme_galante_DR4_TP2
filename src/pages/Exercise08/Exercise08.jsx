import { useState, useMemo } from 'react'
import { faker } from '@faker-js/faker/locale/pt_BR'
import PageWrapper from '../../components/PageWrapper/PageWrapper.jsx'
import './Exercise08.css'

const names = Array.from({ length: 100 }, () => faker.person.fullName())

function Exercise08() {
  const [filter, setFilter] = useState('')

  const filtered = useMemo(() => {
    const lower = filter.toLowerCase().trim()
    if (!lower) return names
    return names.filter((name) => name.toLowerCase().startsWith(lower))
  }, [filter])

  return (
    <PageWrapper exerciseNumber={8} title="Filtro por Início — Nomes">
      <div className="filter-container">
        <input
          className="input-field"
          type="text"
          placeholder="Filtrar por início do nome..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <span className="filter-count">{filtered.length} resultado(s)</span>
        <ul className="name-list">
          {filtered.length === 0 && (
            <li className="empty-message">Nenhum nome encontrado.</li>
          )}
          {filtered.map((name, i) => (
            <li key={i} className="name-item">{name}</li>
          ))}
        </ul>
      </div>
    </PageWrapper>
  )
}

export default Exercise08
