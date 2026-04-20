import { useState } from 'react'
import AccessForm from './components/AccessForm'
import StatusPolling from './components/StatusPolling'
import DigitalBadge from './components/DigitalBadge'
import './App.css'

function App() {
  const [vista, setVista] = useState('formulario')
  const [email, setEmail] = useState('')
  const [folio, setFolio] = useState('')

  const handleSolicitudEnviada = (emailUsuario) => {
    setEmail(emailUsuario)
    setVista('procesando')
  }

  const handleAccesoAprobado = (datos) => {
    setFolio(datos.folio)
    setVista('aprobado')
  }

  const handleAccesoRechazado = (datos) => {
    setFolio(datos.folio)
    setVista('rechazado')
  }

  return (
    <div className="app-wrapper">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <span className="brand-name">Gatekeeper System</span>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="app-main">
        {/* Vista 1: Formulario */}
        {vista === 'formulario' && (
          <AccessForm onSolicitudEnviada={handleSolicitudEnviada} />
        )}

        {/* Vista 2: Polling */}
        {vista === 'procesando' && (
          <StatusPolling
            email={email}
            onAccesoAprobado={handleAccesoAprobado}
            onAccesoRechazado={handleAccesoRechazado}
          />
        )}

        {/* Vista 3: Gafete */}
        {vista === 'aprobado' && (
          <DigitalBadge email={email} folio={folio} />
        )}

        {/* Vista 4: Rechazado */}
        {vista === 'rechazado' && (
          <div className="result-card">
            <h2 className="result-title text-red-500">Acceso Rechazado</h2>
            <p className="result-description">
              El folio <strong>{folio}</strong> no es válido o ya fue utilizado.
            </p>
            <p className="result-hint">Verifica tu folio e intenta de nuevo.</p>
            <button
              onClick={() => { setVista('formulario'); setEmail(''); setFolio(''); }}
              className="btn btn-secondary"
            >
              Volver al inicio
            </button>
          </div>
        )}
      </main>

    </div>
  )
}

export default App
