import { useState, useMemo } from 'react'
import PageWrapper from '../../components/PageWrapper/PageWrapper.jsx'
import './Exercise07.css'

function calcFactorial(n) {
  if (n === 0 || n === 1) return BigInt(1)
  let result = BigInt(1)
  for (let i = 2; i <= n; i++) result *= BigInt(i)
  return result
}

function Exercise07() {
  const [input, setInput] = useState('')

  const number = parseInt(input, 10)
  const isValid = input !== '' && !isNaN(number) && number >= 0 && Number.isInteger(number)

  const factorial = useMemo(() => {
    if (!isValid) return null
    return calcFactorial(number)
  }, [number, isValid])

  return (
    <PageWrapper exerciseNumber={7} title="Fatorial com useMemo">
      <div className="factorial-container">
        <div className="factorial-input-row">
          <input
            className="input-field"
            type="number"
            min="0"
            placeholder="Digite um número inteiro não negativo"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        {input !== '' && (
          <div className="factorial-result">
            {isValid ? (
              <p className="factorial-equation">
                <span className="factorial-label">{number}! =</span>
                <span className="factorial-value">{factorial.toLocaleString('pt-BR')}</span>
              </p>
            ) : (
              <p className="factorial-error">
                Insira um número inteiro não negativo.
              </p>
            )}
          </div>
        )}
      </div>
    </PageWrapper>
  )
}

export default Exercise07
