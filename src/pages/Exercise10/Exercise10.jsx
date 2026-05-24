import { useState, useMemo } from 'react'
import { faker } from '@faker-js/faker/locale/pt_BR'
import PageWrapper from '../../components/PageWrapper/PageWrapper.jsx'
import './Exercise10.css'

const people = Array.from({ length: 100 }, () => ({
  name: faker.person.fullName(),
  jobTitle: faker.person.jobTitle(),
}))

function Exercise10() {
  const [filter, setFilter] = useState('')

  const filtered = useMemo(() => {
    const lower = filter.toLowerCase().trim()
    if (!lower) return people
    return people.filter(
      (p) =>
        p.name.toLowerCase().startsWith(lower) ||
        p.jobTitle.toLowerCase().startsWith(lower)
    )
  }, [filter])

  return (
    <PageWrapper exerciseNumber={10} title="Filtro por Início — Nome + Cargo">
      <div className="filter-container">
        <input
          className="input-field"
          type="text"
          placeholder="Filtrar por início do nome ou cargo..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
        <span className="filter-count">{filtered.length} resultado(s)</span>
        <ul className="people-list">
          {filtered.length === 0 && (
            <li className="empty-message">Nenhum resultado encontrado.</li>
          )}
          {filtered.map((person, i) => (
            <li key={i} className="people-item">
              <span className="people-name">{person.name}</span>
              <span className="people-job">{person.jobTitle}</span>
            </li>
          ))}
        </ul>
      </div>
    </PageWrapper>
  )
}

export default Exercise10
