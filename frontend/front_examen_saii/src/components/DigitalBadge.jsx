import { useState, useRef } from 'react'

export default function DigitalBadge({ email, folio }) {
    const cardRef = useRef(null)
    const [rotacion, setRotacion] = useState({ x: 0, y: 0 })
    const [mouseEncima, setMouseEncima] = useState(false)

    // Este calcula la rotacion rexpecto al mouse
    const handleMouseMove = (e) => {
        if (!cardRef.current) return
        const rect = cardRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width
        const y = (e.clientY - rect.top) / rect.height
        setRotacion({
            x: (y - 0.5) * -20,
            y: (x - 0.5) * 20
        })
    }

    const handleMouseLeave = () => {
        setRotacion({ x: 0, y: 0 })
        setMouseEncima(false)
    }

    //Generar barras de ejemplo (que no tienen funcion)
    const generarBarras = () => {
        const barras = []
        for (let i = 0; i < 40; i++) {
            const ancho = Math.random() > 0.6 ? 3 : Math.random() > 0.3 ? 2 : 1
            barras.push(
                <div
                    key={i}
                    className="badge-barcode-bar"
                    style={{
                        width: `${ancho}px`,
                        height: '36px',
                        marginRight: '1px'
                    }}
                />
            )
        }
        return barras
    }

    return (
        <div className="badge-wrapper">
            <div className="badge-header">
                <h2 className="result-title">¡Acceso Aprobado!</h2>
                <p className="result-description">Tu gafete digital ha sido generado</p>
            </div>

            <div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setMouseEncima(true)}
                onMouseLeave={handleMouseLeave}
                className="badge-3d-container"
            >
                <div
                    className="badge-card"
                    style={{
                        transform: `rotateX(${rotacion.x}deg) rotateY(${rotacion.y}deg)`,
                        boxShadow: mouseEncima
                            ? '0 20px 40px rgba(5, 150, 105, 0.12), 0 0 0 1px rgba(5, 150, 105, 0.08)'
                            : '0 1px 3px rgba(0, 0, 0, 0.04)',
                    }}
                >
                    <div className="badge-top-row">
                        <div>
                            <div className="badge-org">Gatekeeper System</div>
                            <div className="badge-org-sub">ITSES — Acceso Verificado</div>
                        </div>
                        <div className="badge-verified">
                            <span>Verificado</span>
                        </div>
                    </div>

                    <div className="badge-avatar">
                        <svg width="28" height="28" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                        </svg>
                    </div>

                    <div className="badge-info">
                        <div className="badge-email">{email}</div>
                        <div className="badge-folio">Folio: {folio}</div>
                    </div>

                    <div className="badge-barcode">
                        {generarBarras()}
                    </div>
                    <div className="badge-serial">
                        {folio} | {new Date().toLocaleDateString()}
                    </div>
                </div>
            </div>

        </div>
    )
}
