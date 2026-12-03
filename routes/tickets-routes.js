var router = require('express').Router();
var {evento, usuario, compra} = require('../conexion')

var passwordAdmin = 'admin123';

router.get('/', (req, res) => {
    res.render('pages/index')
})

router.get('/paginaeventos', (req, res) => {
    evento.findAll()
        .then((data) => {
            res.render('pages/paginaeventos', { eventos: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e)
            res.status(500).send('Error en la consulta')
        })
})

router.get('/admin', (req, res) => {
    res.render('pages/admin')
})

router.post('/administracion', (req, res) => {
    if (req.body.password === passwordAdmin) {
        res.redirect('/oppadmin')
    } else {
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
            console.log("Error en la consulta:" + " " + e)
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
            console.log("Error al registrar la compra:" + " " + e)
            res.status(500).send('Error al registrar la compra')
        })
})

router.get('/listarEventos', (req, res) => {
    evento.findAll()
        .then((data) => {
            res.render('pages/listarEventos', { eventos: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e)
            res.status(500).send('Error en la consulta')
        })
})

router.get('/listarCompras', (req, res) => {
    compra.findAll()
        .then((data) => {
            res.render('pages/listarCompras', { compras: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e)
            res.status(500).send('Error en la consulta')
        })
})

router.get('/listarUsuarios', (req, res) => {
    usuario.findAll()
        .then((data) => {
            res.render('pages/listarUsuarios', { usuarios: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e)
            res.status(500).send('Error en la consulta')
        })
})

router.get('/buscarUsuario/:id', (req, res) => {
    usuario.findAll({
        where: {
            id_usuario: req.params.id
        }
    })
        .then((data) => {
            res.render('pages/modificarUsuario', { usuarios: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e)
            res.status(500).send('Error en la consulta')
        })
})

router.get('/insertarUsuario', (req, res) => {
    res.render('pages/insertarUsuario')
})

router.post('/guardarUsuario', (req, res) => {
    usuario.create({
        nombre: req.body.nombre,
        correo: req.body.correo
    })
        .then(() => {
            res.redirect('/listarUsuarios')
        })
        .catch((e) => {
            console.log("Error al guardar:" + " " + e)
            res.status(500).send('Error al guardar')
        })
})

router.post('/modificarUsuario', (req, res) => {
    usuario.update({
        nombre: req.body.nombre,
        correo: req.body.correo
    }, {
        where: {
            id_usuario: req.body.id_usuario
        }
    })
        .then(() => {
            res.redirect('/listarUsuarios')
        })
        .catch((e) => {
            console.log("Error al modificar:" + " " + e)
            res.status(500).send('Error al modificar')
        })
})

router.get('/eliminarUsuario/:id', (req, res) => {
    usuario.destroy({
        where: {
            id_usuario: req.params.id
        }
    })
        .then(() => {
            res.redirect('/listarUsuarios')
        })
        .catch((e) => {
            console.log("Error al eliminar:" + " " + e)
            res.status(500).send('Error al eliminar. Puede tener compras relacionadas')
        })
})

router.get('/buscarEvento/:id', (req, res) => {
    evento.findAll({
        where: {
            id_evento: req.params.id
        }
    })
        .then((data) => {
            res.render('pages/modificarEvento', { eventos: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e)
            res.status(500).send('Error en la consulta')
        })
})

router.get('/insertarEvento', (req, res) => {
    res.render('pages/insertarEvento')
})

router.post('/guardarEvento', (req, res) => {
    evento.create({
        nombre: req.body.nombre,
        artista: req.body.artista,
        descripcion: req.body.descripcion,
        lugar: req.body.lugar,
        fecha: req.body.fecha,
        boletos_disponibles: req.body.boletos_disponibles,
        precio: req.body.precio
    })
        .then(() => {
            res.redirect('/listarEventos')
        })
        .catch((e) => {
            console.log("Error al guardar:" + " " + e)
            res.status(500).send('Error al guardar')
        })
})

router.post('/modificarEvento', (req, res) => {
    evento.update({
        nombre: req.body.nombre,
        artista: req.body.artista,
        descripcion: req.body.descripcion,
        lugar: req.body.lugar,
        fecha: req.body.fecha,
        boletos_disponibles: req.body.boletos_disponibles,
        precio: req.body.precio
    }, {
        where: {
            id_evento: req.body.id_evento
        }
    })
        .then(() => {
            res.redirect('/listarEventos')
        })
        .catch((e) => {
            console.log("Error al modificar:" + " " + e)
            res.status(500).send('Error al modificar')
        })
})

router.get('/eliminarEvento/:id', (req, res) => {
    evento.destroy({
        where: {
            id_evento: req.params.id
        }
    })
        .then(() => {
            res.redirect('/listarEventos')
        })
        .catch((e) => {
            console.log("Error al eliminar:" + " " + e)
            res.status(500).send('Error al eliminar. Puede tener compras relacionadas')
        })
})

router.get('/buscarCompra/:id', (req, res) => {
    compra.findAll({
        where: {
            id_compra: req.params.id
        }
    })
        .then((data) => {
            res.render('pages/modificarCompra', { compras: data })
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e)
            res.status(500).send('Error en la consulta')
        })
})

router.get('/insertarCompra', (req, res) => {
    res.render('pages/insertarCompra')
})

router.post('/crearCompra', (req, res) => {
    compra.create({
        id_usuario: req.body.id_usuario,
        id_evento: req.body.id_evento,
        cantidad: req.body.cantidad,
        total: req.body.total
    })
        .then(() => {
            res.redirect('/listarCompras')
        })
        .catch((e) => {
            console.log("Error al guardar:" + " " + e)
            res.status(500).send('Error al guardar')
        })
})

router.post('/modificarCompra', (req, res) => {
    compra.update({
        id_usuario: req.body.id_usuario,
        id_evento: req.body.id_evento,
        cantidad: req.body.cantidad,
        total: req.body.total
    }, {
        where: {
            id_compra: req.body.id_compra
        }
    })
        .then(() => {
            res.redirect('/listarCompras')
        })
        .catch((e) => {
            console.log("Error al modificar:" + " " + e)
            res.status(500).send('Error al modificar')
        })
})
router.get('/eliminarCompra/:id', (req, res) => {
    compra.destroy({
        where: {
            id_compra: req.params.id
        }
    })
        .then(() => {
            res.redirect('/listarCompras')
        })
        .catch((e) => {
            console.log("Error al eliminar:" + " " + e)
            res.status(500).send('Error al eliminar')
        })
})

module.exports = router;
