import { useState } from 'react'
import { solicitarAcceso } from '../services/gatekeeperService'

export default function AccessForm({ onSolicitudEnviada }) {
    const [email, setEmail] = useState('')
    const [folio, setFolio] = useState('')
    const [error, setError] = useState('')
    const [cargando, setCargando] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (!email.endsWith('@itses.edu.mx')) {
            setError('El correo debe ser institucional (@itses.edu.mx)')
            return
        }

        if (!folio.trim()) {
            setError('El folio de pago es obligatorio')
            return
        }

        try {
            setCargando(true)
            await solicitarAcceso(email, folio)
            onSolicitudEnviada(email)
        } catch (err) {
            setError(err.message || 'Ocurrió un error al enviar la solicitud')
        } finally {
            setCargando(false)
        }
    }

    return (
        <div className="card">
            <div className="card-header">
                <h2 className="card-title">Verificar Acceso</h2>
                <p className="card-subtitle">Ingresa tus datos institucionales</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email" className="form-label">
                        Correo institucional
                    </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="alumno@itses.edu.mx"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="form-input"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="folio" className="form-label">
                        Folio de pago
                    </label>
                    <input
                        id="folio"
                        type="text"
                        placeholder="Ej: FOLIO-001"
                        value={folio}
                        onChange={(e) => setFolio(e.target.value)}
                        required
                        className="form-input"
                    />
                </div>

                {error && (
                    <div className="alert-error">{error}</div>
                )}
                <button type="submit" disabled={cargando} className="btn btn-primary">
                    {cargando ? (
                        <>
                            <svg className="spinner" width="16" height="16" viewBox="0 0 24 24">
                                <circle opacity="0.25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path opacity="0.75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Verificando...
                        </>
                    ) : (
                        'Validar'
                    )}
                </button>
            </form>
        </div>
    )
}
