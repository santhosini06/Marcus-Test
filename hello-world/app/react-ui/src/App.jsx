import { useEffect, useState } from 'react'
import '@ui5/webcomponents/dist/Card.js'
import '@ui5/webcomponents/dist/CardHeader.js'
import '@ui5/webcomponents/dist/Title.js'
import '@ui5/webcomponents/dist/Button.js'
import '@ui5/webcomponents/dist/BusyIndicator.js'

export default function App() {
  const [greeting, setGreeting] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchGreeting = () => {
    setLoading(true)
    setError(null)
    fetch('/hello/greet()')
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch greeting')
        return r.json()
      })
      .then(data => {
        setGreeting(data.value)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchGreeting()
  }, [])

  return (
    <div className="app-container">
      <div className="card-wrapper">
        <ui5-card>
          <ui5-card-header
            slot="header"
            title-text="Hello World"
            subtitle-text="SAP CAP Application"
          />
          <div className="card-content">
            {loading ? (
              <div className="center">
                <ui5-busy-indicator active size="Medium" />
              </div>
            ) : error ? (
              <div className="error-msg">⚠️ {error}</div>
            ) : (
              <div className="greeting-box">
                <ui5-title level="H2" class="greeting-text">{greeting}</ui5-title>
              </div>
            )}
            <div className="action-row">
              <ui5-button design="Emphasized" onClick={fetchGreeting}>
                Say Hi Again!
              </ui5-button>
            </div>
          </div>
        </ui5-card>
      </div>
    </div>
  )
}
