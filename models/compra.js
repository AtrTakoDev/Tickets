var sequelize = require('sequelize');

module.exports = (conexion) => {
    const CompraSchema = conexion.define('compra',{
        id_compra: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        id_usuario: {
            type: sequelize.INTEGER
        },
        id_evento: {
            type: sequelize.INTEGER
        },
        cantidad: {
            type: sequelize.INTEGER
        },
        total: {
            type: sequelize.DECIMAL(10, 2)
        },
        fecha_compra: {
            type: sequelize.DATE,
            defaultValue: sequelize.NOW
        }
    },{
        timestamps: false
    });
    return CompraSchema;
}
