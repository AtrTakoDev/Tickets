var sequelize = require('sequelize');
var eventoModelo = require('./models/evento');
var usuarioModelo = require('./models/usuario');
var compraModelo = require('./models/compra');

const conexion = new sequelize('tickets', '23p4NyShMjTWrKo.root', 'F0Z9tH62wCZRq4ap', {
    host: 'gateway01.us-east-1.prod.aws.tidbcloud.com',
    port: 4000,
    dialect: 'mysql',
    dialectOptions: {
        ssl: {
            minVersion: 'TLSv1.2',
            rejectUnauthorized: true
        }
    }
});

const evento = eventoModelo(conexion);
const usuario = usuarioModelo(conexion);
const compra = compraModelo(conexion);

conexion.sync({force:false})
    .then(() => {
        console.log('Conexion exitosa a la BD');
    })
    .catch(e => {
        console.error('Error en la conexión'+ " "+ e);
    })

module.exports = {
    conexion,
    evento,
    usuario,
    compra
}
