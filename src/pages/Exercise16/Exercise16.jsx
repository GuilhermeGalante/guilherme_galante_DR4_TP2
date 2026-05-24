import { useState } from 'react'
import PageWrapper from '../../components/PageWrapper/PageWrapper.jsx'
import './Exercise16.css'

function Exercise16() {
  const [decade, setDecade] = useState('')
  const [ranking, setRanking] = useState([])
  const [period, setPeriod] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = () => {
    const num = parseInt(decade, 10)
    if (isNaN(num) || num % 10 !== 0 || num < 1930 || num > 2000) {
      setError('Insira uma década válida terminada em zero (ex: 1950, 1960, 1990).')
      setRanking([])
      return
    }
    setError('')
    setLoading(true)
    setRanking([])
    fetch(`https://servicodados.ibge.gov.br/api/v2/censos/nomes/ranking/?decada=${num}`)
      .then((res) => res.json())
      .then((data) => {
        const entry = data[0]
        setPeriod(entry?.periodo || '')
        setRanking(entry?.res || [])
        setLoading(false)
      })
      .catch(() => {
        setError('Erro ao buscar dados. Tente novamente.')
        setLoading(false)
      })
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <PageWrapper exerciseNumber={16} title="Ranking de Nomes por Década">
      <div className="ranking-container">
        <div className="ranking-input-row">
          <input
            className="input-field"
            type="number"
            min="1930"
            max="2000"
            step="10"
            placeholder="Digite uma década (ex: 1950)"
            value={decade}
            onChange={(e) => setDecade(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn btn-primary" onClick={handleSearch} disabled={loading}>
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </div>
        {error && <p className="ranking-error">{error}</p>}
        {period && (
          <p className="ranking-period">Período: <strong>{period}</strong></p>
        )}
        {ranking.length > 0 && (
          <table className="ranking-table">
            <thead>
              <tr>
                <th>Posição</th>
                <th>Nome</th>
                <th>Frequência</th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((entry) => (
                <tr key={entry.nome} className={entry.ranking <= 3 ? 'ranking-top' : ''}>
                  <td className="ranking-pos">
                    <span className={`ranking-badge ranking-badge--${entry.ranking}`}>
                      {entry.ranking}º
                    </span>
                  </td>
                  <td className="ranking-name">{entry.nome}</td>
                  <td className="ranking-freq">{entry.frequencia.toLocaleString('pt-BR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </PageWrapper>
  )
}

export default Exercise16
