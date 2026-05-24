import { useState, useEffect } from 'react'
import PageWrapper from '../../components/PageWrapper/PageWrapper.jsx'
import './Exercise12.css'

function Exercise12() {
  const [ufs, setUfs] = useState([])
  const [municipalities, setMunicipalities] = useState([])
  const [selectedUf, setSelectedUf] = useState('')
  const [selectedMunicipality, setSelectedMunicipality] = useState('')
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
      setSelectedMunicipality('')
      return
    }
    setLoadingMunicipalities(true)
    setSelectedMunicipality('')
    fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${selectedUf}/municipios`)
      .then((res) => res.json())
      .then((data) => {
        setMunicipalities(data)
        setLoadingMunicipalities(false)
      })
  }, [selectedUf])

  return (
    <PageWrapper exerciseNumber={12} title="IBGE — UF e Municípios">
      <div className="ibge-container">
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
        <div className="ibge-field">
          <label className="ibge-label">Município</label>
          <select
            className="select-field"
            value={selectedMunicipality}
            onChange={(e) => setSelectedMunicipality(e.target.value)}
            disabled={!selectedUf || loadingMunicipalities}
          >
            <option value="">
              {!selectedUf
                ? 'Selecione um estado primeiro'
                : loadingMunicipalities
                ? 'Carregando...'
                : 'Selecione um município'}
            </option>
            {municipalities.map((m) => (
              <option key={m.id} value={m.nome}>{m.nome}</option>
            ))}
          </select>
        </div>
        {selectedMunicipality && (
          <div className="ibge-result">
            <strong>{selectedMunicipality}</strong> — {selectedUf}
          </div>
        )}
      </div>
    </PageWrapper>
  )
}

export default Exercise12
