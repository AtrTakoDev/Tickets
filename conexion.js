var sequelize = require('sequelize');
var eventoModelo = require('./models/evento');

const conexion = new sequelize('tickets','4Le7w83Snquz68J.root','GAGjLIfye3N6ITVn',{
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

conexion.sync({force:false})
    .then(() => {
        console.log('Conexion exitosa a la BD');
    })
    .catch(e => {
        console.error('Error en la conexión' + " " + e);
    });

module.exports = {
    evento
}