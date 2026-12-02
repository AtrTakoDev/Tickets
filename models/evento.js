var sequelize = require('sequelize');

module.exports = (conexion) => {
    const EventoSchema = conexion.define('evento',{
        id_evento: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: sequelize.STRING(150)
        },
        descripcion: {
            type: sequelize.TEXT
        },
        artista: {
            type: sequelize.STRING(120)
        },
        lugar: {
            type: sequelize.STRING(150)
        },
        fecha: {
            type: sequelize.DATE
        },
        boletos_disponibles: {
            type: sequelize.INTEGER
        },
        precio: {
            type: sequelize.DECIMAL(10, 2)
        }
    },{
        timestamps: false
    });
    return EventoSchema;
}
