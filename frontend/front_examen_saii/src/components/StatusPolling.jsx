import { useState, useEffect, useRef } from 'react'
import { verificarEstatus } from '../services/gatekeeperService'

export default function StatusPolling({ email, onAccesoAprobado, onAccesoRechazado }) {
    const [error, setError] = useState('')
    const intervaloRef = useRef(null)

    useEffect(() => {
        const consultarEstatus = async () => {
            try {
                const data = await verificarEstatus(email)

                if (data) {
                    if (data.estatus === 'Aceptado') {
                        clearInterval(intervaloRef.current)
                        onAccesoAprobado(data)
                        return
                    }

                    if (data.estatus === 'Rechazado') {
                        clearInterval(intervaloRef.current)
                        onAccesoRechazado(data)
                        return
                    }
                }
            } catch (err) {
                setError('Error al consultar el estatus')
                console.error(err)
            }
        }

        consultarEstatus()
        intervaloRef.current = setInterval(consultarEstatus, 5000)
        return () => clearInterval(intervaloRef.current)
    }, [email])

    if (error) {
        return (
            <div className="polling-card">
                <p className="alert-error">{error}</p>
            </div>
        )
    }

    return (
        <div className="polling-card">
            <div className="polling-spinner">
                <svg className="spinner" width="36" height="36" viewBox="0 0 24 24">
                    <circle opacity="0.2" cx="12" cy="12" r="10" stroke="#059669" strokeWidth="3" fill="none" />
                    <path opacity="1" fill="#059669" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
            </div>

            <h2 className="card-title" style={{ marginBottom: '0.25rem' }}>Verificando folio</h2>
            <p className="card-subtitle">Estamos validando tu información de folio</p>

            <div className="polling-email">{email}</div>
        </div>
    )
}
