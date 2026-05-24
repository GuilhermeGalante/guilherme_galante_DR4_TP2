import { useState, useEffect, useMemo } from 'react'
import PageWrapper from '../../components/PageWrapper/PageWrapper.jsx'
import '../Exercise12/Exercise12.css'

function Exercise15() {
  const [ufs, setUfs] = useState([])
  const [municipalities, setMunicipalities] = useState([])
  const [selectedUf, setSelectedUf] = useState('')
  const [filter, setFilter] = useState('')
  const [loadingUfs, setLoadingUfs] = useState(true)
  const [loadingMunicipalities, setLoadingMunicipalities] = useState(false)

  useEffect(() => {
    fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome')
      .then((res) => res.json())
      .then((data) => {
        setUfs(data)
        setLoadingUfs(false)
      })
  }, [])

  useEffect(() => {
    if (!selectedUf) {
      setMunicipalities([])
      setFilter('')
      return
    }
    setLoadingMunicipalities(true)
    setFilter('')
    fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${selectedUf}/municipios`)
      .then((res) => res.json())
      .then((data) => {
        setMunicipalities(data)
        setLoadingMunicipalities(false)
      })
  }, [selectedUf])

  const filtered = useMemo(() => {
    const lower = filter.toLowerCase().trim()
    if (!lower) return municipalities
    return municipalities.filter((m) => m.nome.toLowerCase().includes(lower))
  }, [filter, municipalities])

  return (
    <PageWrapper exerciseNumber={15} title="IBGE — Filtro por Contém nos Municípios">
      <div className="ibge-container" style={{ maxWidth: '600px' }}>
        <div className="ibge-field">
          <label className="ibge-label">Estado (UF)</label>
          <select
            className="select-field"
            value={selectedUf}
            onChange={(e) => setSelectedUf(e.target.value)}
            disabled={loadingUfs}
          >
            <option value="">{loadingUfs ? 'Carregando...' : 'Selecione um estado'}</option>
            {ufs.map((uf) => (
              <option key={uf.id} value={uf.sigla}>
                {uf.nome} ({uf.sigla})
              </option>
            ))}
          </select>
        </div>
        {selectedUf && !loadingMunicipalities && (
          <>
            <div className="ibge-field">
              <label className="ibge-label">Filtrar municípios (por conteúdo)</label>
              <input
                className="input-field"
                type="text"
                placeholder="Digite caracteres contidos no nome..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
            <div className="ibge-field">
              <label className="ibge-label">
                Municípios ({filtered.length})
              </label>
              <ul className="ibge-municipality-list">
                {filtered.length === 0 && (
                  <li className="empty-message">Nenhum município encontrado.</li>
                )}
                {filtered.map((m) => (
                  <li key={m.id} className="ibge-municipality-item">{m.nome}</li>
                ))}
              </ul>
            </div>
          </>
        )}
        {selectedUf && loadingMunicipalities && (
          <p className="ibge-loading">Carregando municípios...</p>
        )}
      </div>
    </PageWrapper>
  )
}

export default Exercise15
