var sequelize = require('sequelize');

module.exports = (conexion) => {
    const UsuarioSchema = conexion.define('usuario',{
        id_usuario: {
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: sequelize.STRING(150)
        },
        correo: {
            type: sequelize.STRING(150)
        }
    },{
        timestamps: false
    });
    return UsuarioSchema;
}
