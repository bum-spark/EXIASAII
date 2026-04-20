const API_URL = 'http://localhost:4000/api'

//funcion para enviar la solicitud de verificacion de informacion
//POST /api/solicitar-acceso
export async function solicitarAcceso(email, folio) {
    const response = await fetch(`${API_URL}/solicitar-acceso`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, folio })
    })

    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || `Error al solicitar acceso: ${response.status}`)
    }

    const json = await response.json()
    return json.data
}

//Esta funcion lo llama el componente StatusPolling.jsx cada 5-10 segundos desde
//GET /api/verificar-estatus/{email}
export async function verificarEstatus(email) {
    //Se hace un GET al backend con el email
    const response = await fetch(`${API_URL}/verificar-estatus/${email}`)

    if (!response.ok) {
        if (response.status === 404) return null
        throw new Error(`Error al verificar estatus: ${response.status}`)
    }

    const json = await response.json()
    return json.data
}
