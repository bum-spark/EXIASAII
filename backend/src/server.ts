import express from 'express'
import cors from 'cors'
import router from './router'
import db from './config/db'

async function connectDB() {
    try {
        await db.authenticate()
        db.sync({ alter: true })
        console.log("Conexión exitosa a la base de datos (Neon)");
    } catch (error) {
        console.log(error);
        console.log("Error al conectar con la base de datos");  
    }
}
connectDB()
const server = express()

/**
 * Configuración de CORS
 */
server.use(cors({
    origin: [
        'http://localhost:5173',  // Frontend React
        'http://localhost:5678'   // n8n 
    ]
}))

// Middleware para que Express pueda leer el body de las peticiones como JSON
server.use(express.json())

server.use('/api', router)

export default server
