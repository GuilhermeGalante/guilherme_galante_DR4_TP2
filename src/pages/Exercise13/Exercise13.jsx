import { useState, useEffect } from 'react'
import PageWrapper from '../../components/PageWrapper/PageWrapper.jsx'
import '../Exercise12/Exercise12.css'

function Exercise13() {
  const [ufs, setUfs] = useState([])
  const [municipalities, setMunicipalities] = useState([])
  const [selectedUf, setSelectedUf] = useState('')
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
      return
    }
    setLoadingMunicipalities(true)
    fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${selectedUf}/municipios`)
      .then((res) => res.json())
      .then((data) => {
        setMunicipalities(data)
        setLoadingMunicipalities(false)
      })
  }, [selectedUf])

  return (
    <PageWrapper exerciseNumber={13} title="IBGE — UF + Lista de Municípios">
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
        {selectedUf && (
          <div className="ibge-field">
            <label className="ibge-label">
              Municípios {municipalities.length > 0 && `(${municipalities.length})`}
            </label>
            {loadingMunicipalities ? (
              <p className="ibge-loading">Carregando municípios...</p>
            ) : (
              <ul className="ibge-municipality-list">
                {municipalities.map((m) => (
                  <li key={m.id} className="ibge-municipality-item">{m.nome}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </PageWrapper>
  )
}

export default Exercise13
