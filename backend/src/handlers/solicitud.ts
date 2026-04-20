/**
 * Hay 3 handlers:
 * 1. solicitarAcceso → POST /api/solicitar-acceso (el usuario pide acceso)
 * 2. verificarEstatus → GET /api/verificar-estatus/:email (el frontend consulta el estado)
 * 3. callbackEstatus → PATCH /api/callback-estatus (n8n actualiza el estado)
 */

import { Request, Response } from "express";
import Solicitud from "../models/Solicitud.model";

/**
 * solicitarAcceso
 * Registra una nueva solicitud de acceso
 * 
 * body JSON :
 *   - email (string)
 *   - folio (string)
 */
export const solicitarAcceso = async (req: Request, res: Response) => {
    try {
        const { email, folio } = req.body

        const solicitud = await Solicitud.create({
            email,
            folio,
            estatus: 'Procesando'
        })

        //Se intenta notificar a n8n mediante un webhook
        const n8nUrl = process.env.N8N_URL
        if (n8nUrl) {
            try {
                await fetch(n8nUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, folio })
                })
                console.log('Webhook enviado a n8n correctamente')
            } catch (webhookError) {
                console.log('No se pudo contactar a n8n (puede no estar activo):', webhookError)
            }
        }
        res.json({ data: solicitud })

    } catch (error) {
        console.log(error)
        res.status(500).json({ error: 'Error al crear la solicitud' })
    }
}

/**
 * verificarEstatus 
 * Consulta el estado actual de una solicitud
 * 
 * parámetro en la URL:
 *   - email (string)
 */
export const verificarEstatus = async (req: Request<{email: string}>, res: Response) => {
    try {
        const { email } = req.params

        //Se busca la solicitud más reciente
        //CreatedAt es para ordenar por fecha, DESC es para descendente
        const solicitud = await Solicitud.findOne({
            where: { email },
            order: [['createdAt', 'DESC']]
        })

        if (!solicitud) {
            return res.status(404).json({ error: 'No se encontró ninguna solicitud con ese correo' })
        }
        res.json({ data: solicitud })

    } catch (error) {
        console.log(error)
        res.status(500).json({ error: 'Error al verificar el estatus' })
    }
}

/**
 * callbackEstatus 
 * Actualiza el estatus de una solicitud (usado por n8n)
 * 
 * Body JSON con:
 *   - email (string)
 *   - estatus (string) (osea aqui es el nuevo estatus: "Aceptado" o "Rechazado")
 */
export const callbackEstatus = async (req: Request, res: Response) => {
    try {
        const { email, estatus } = req.body

        //Se busca la solicitud más reciente
        const solicitud = await Solicitud.findOne({
            where: { email },
            order: [['createdAt', 'DESC']]
        })

        if (!solicitud) {
            return res.status(404).json({ error: 'No se encontró la solicitud' })
        }

        //Se actualiza el estatus ( de "Procesando" a "Aceptado")
        solicitud.estatus = estatus
        await solicitud.save()
        res.json({ data: 'Estatus actualizado correctamente' })

    } catch (error) {
        console.log(error)
        res.status(500).json({ error: 'Error al actualizar el estatus' })
    }
}
