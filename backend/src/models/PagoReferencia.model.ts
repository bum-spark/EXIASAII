import { Table, Column, Model, DataType, Default } from 'sequelize-typescript'

@Table({
    tableName: 'pagos_referencia'
})

class PagoReferencia extends Model {
    @Column({
        type: DataType.STRING(50),
        allowNull: false,
        unique: true
    })
    
    declare folio: string
    @Default(false)
    @Column({
        type: DataType.BOOLEAN,
        allowNull: false
    })
    declare usado: boolean
}

export default PagoReferencia
