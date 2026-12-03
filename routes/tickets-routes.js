var router = require('express').Router();
var {evento, usuario, compra} = require('../conexion')

var passwordAdmin = 'admin123';

router.get('/', (req,res) => {
    res.render('pages/index')
})

router.get('/paginaeventos', (req, res) => {
    evento.findAll()
        .then((data) => {
            res.render('pages/paginaeventos', { eventos: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " "+e)
            res.status(500).send('Error en la consulta')
        })
})

router.get('/admin', (req, res) => {
    res.render('pages/admin')
})

router.post('/administracion', (req, res) => {
    if(req.body.password === passwordAdmin){
        res.redirect('/oppadmin')
    }else{
        res.redirect('/admin')
    }
})

router.get('/oppadmin', (req, res) => {
    res.render('pages/oppadmin')
})

router.get('/comprarboleto/:id', (req, res) => {
    evento.findAll({
        where: {
            id_evento: req.params.id
        }
    })
        .then((data) => {
            res.render('pages/comprarboleto', { eventos: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " "+e)
            res.status(500).send('Error en la consulta')
        })
})

router.get('/graciasCompra', (req, res) => {
    res.render('pages/graciasCompra')
})

router.post('/guardarCompra', (req, res) => {
    var idEvento = req.body.id_evento
    var cantidad = Number(req.body.cantidad)
    var nombre = req.body.nombre
    var correo = req.body.correo

    if (!Number.isInteger(cantidad) || cantidad < 1 || !nombre || !correo) {
        return res.status(400).send('Datos de compra no válidos')
    }

    evento.findAll({
        where: {
            id_evento: idEvento
        }
    })
        .then((eventos) => {
            if (eventos.length === 0) {
                return res.send('El evento no existe')
            }

            var eventoComprado = eventos[0]

            if (cantidad > eventoComprado.boletos_disponibles) {
                return res.send('No hay suficientes boletos disponibles')
            }

            var total = cantidad * eventoComprado.precio

            return usuario.findAll({
                where: {
                    correo: correo
                }
            })
                .then((usuarios) => {
                    if (usuarios.length > 0) {
                        return usuarios[0].id_usuario
                    } else {
                        return usuario.create({
                            nombre: nombre,
                            correo: correo
                        })
                            .then((nuevo) => {
                                return nuevo.id_usuario
                            })
                    }
                })
                .then((idUsuario) => {
                    return compra.create({
                        id_usuario: idUsuario,
                        id_evento: idEvento,
                        cantidad: cantidad,
                        total: total
                    })
                })
                .then(() => {
                    return evento.update({
                        boletos_disponibles: eventoComprado.boletos_disponibles - cantidad
                    }, {
                        where: {
                            id_evento: idEvento
                        }
                    })
                })
                .then(() => {
                    console.log('Se registró la compra')
                    res.redirect('/graciasCompra')
                })
        })
        .catch((e) => {
            console.log("Error al registrar la compra:" + " "+e)
            res.status(500).send('Error al registrar la compra')
        })
})

router.get('/listarEventos', (req, res) => {
    evento.findAll()
        .then((data) => {
            res.render('pages/listarEventos', { eventos: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " "+e)
            res.status(500).send('Error en la consulta')
        })
})

router.get('/listarCompras', (req, res) => {
    compra.findAll()
        .then((data) => {
            res.render('pages/listarCompras', { compras: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " "+e)
            res.status(500).send('Error en la consulta')
        })
})

router.get('/listarUsuarios', (req, res) => {
    usuario.findAll()
        .then((data) => {
            res.render('pages/listarUsuarios', { usuarios: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " "+e)
            res.status(500).send('Error en la consulta')
        })
})

module.exports = router;
