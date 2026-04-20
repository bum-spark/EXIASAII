import { Sequelize } from 'sequelize-typescript'
import dotenv from 'dotenv'
import Solicitud from '../models/Solicitud.model'
import PagoReferencia from '../models/PagoReferencia.model'

dotenv.config()

const db = new Sequelize(process.env.DB_URL!, {
    models: [Solicitud, PagoReferencia],
    // Configuracion SSL requerida por Neon
    dialectOptions: {
        ssl: {
            require: true,  // Neon necesita de SSL
            rejectUnauthorized: false // este acepta certificados
        }
    }
})

export default db