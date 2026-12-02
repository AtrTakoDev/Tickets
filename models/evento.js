var sequelize = require('sequelize');

module.exports = (conexion) => {
    const EventoSchema = conexion.define('evento', {
        id_evento: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: sequelize.STRING
        },
        descripcion: {
            type: sequelize.TEXT
        },
        artista: {
            type: sequelize.STRING
        },
        lugar: {
            type: sequelize.STRING
        },
        fecha: {
            type: sequelize.DATEONLY
        },
        boletos_disponibles: {
            type: sequelize.INTEGER
        },
        precio: {
            type: sequelize.DOUBLE
        }
    });
    return EventoSchema;
}