import { Router } from 'express'
import { body, param } from 'express-validator'
import { handlerInputErrors } from './middleware'
import { solicitarAcceso, verificarEstatus, callbackEstatus } from './handlers/solicitud'

const router = Router()

/**
 * POST /solicitar-acceso
 * Recibe: { email: string, folio: string }
 */
router.post('/solicitar-acceso',
    body('email')
        .notEmpty().withMessage('El correo electrónico es obligatorio')
        .isEmail().withMessage('Debe ser un correo electrónico válido'),
    body('folio')
        .notEmpty().withMessage('El folio de pago es obligatorio'),
    handlerInputErrors,
    solicitarAcceso
)

/**
 * GET /verificar-estatus/:email
 * Parámetro en URL: email del usuario a consultar
 */
router.get('/verificar-estatus/:email',
    param('email')
        .isEmail().withMessage('El correo electrónico no es válido'),
    handlerInputErrors,
    verificarEstatus
)

/**
 * PATCH /callback-estatus
 * Recibe: { email: string, estatus: string }
 * Este endpoint lo usa n8n para actualizar el resultado de la validación.
 */
router.patch('/callback-estatus', body('email')
        .notEmpty().withMessage('El correo electrónico es obligatorio')
        .isEmail().withMessage('Debe ser un correo electrónico válido'),
    body('estatus')
        .notEmpty().withMessage('El estatus es obligatorio')
        .isIn(['Aceptado', 'Rechazado']).withMessage('El estatus debe ser "Aceptado" o "Rechazado"'),
    handlerInputErrors,
    callbackEstatus)

export default router