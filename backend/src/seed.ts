/**
 * Para seeder la base en Neon usar
 * npx ts-node src/seed.ts
 * npm run dev
 */

import db from './config/db'
import PagoReferencia from './models/PagoReferencia.model'

const foliosValidos = [
    { folio: 'FOLIO-001' },
    { folio: 'FOLIO-002' },
    { folio: 'FOLIO-003' },
    { folio: 'FOLIO-004' },
    { folio: 'FOLIO-005' },
    { folio: 'FOLIO-006' },
    { folio: 'FOLIO-007' },
    { folio: 'FOLIO-008' },
    { folio: 'FOLIO-009' },
    { folio: 'FOLIO-010' },
]

async function seed() {
    try {
        await db.authenticate()

        await db.sync({ force: true })

        await PagoReferencia.bulkCreate(foliosValidos)
        console.log('Folios de prueba insertados:')
        foliosValidos.forEach(f => console.log(`   → ${f.folio}`))

    } catch (error) {
        console.error('Error al ejecutar el seed:', error)
    } finally {
        await db.close()
    }
}

seed()
