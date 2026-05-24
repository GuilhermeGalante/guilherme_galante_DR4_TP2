import { Link } from 'react-router-dom'
import './PageWrapper.css'

function PageWrapper({ exerciseNumber, title, children }) {
  return (
    <div className="page-wrapper">
      <div className="page-header">
        <Link to="/" className="back-link">← Voltar</Link>
        <div className="page-title-block">
          <span className="exercise-badge">Exercício {exerciseNumber}</span>
          <h1>{title}</h1>
        </div>
      </div>
      <div className="page-content">
        {children}
      </div>
    </div>
  )
}

export default PageWrapper
