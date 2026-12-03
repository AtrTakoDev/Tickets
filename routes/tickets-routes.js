var router = require('express').Router();
var {conexion, evento, usuario, compra} = require('../conexion')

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
    var idEvento = Number(req.body.id_evento)
    var cantidad = Number(req.body.cantidad)
    var nombre = String(req.body.nombre || '').trim()
    var correo = String(req.body.correo || '').trim()

    if (!Number.isInteger(idEvento) || idEvento < 1 || !Number.isInteger(cantidad) || cantidad < 1 || nombre === '' || correo.indexOf('@') === -1) {
        return res.status(400).send('Datos de compra no válidos')
    }

    var idUsuario
    var eventoComprado
    var total

    conexion.transaction()
        .then((t) => {
            return usuario.findAll({
                where: {
                    correo: correo
                },
                transaction: t
            })
                .then((usuarios) => {
                    if (usuarios.length > 0) {
                        return usuarios[0].id_usuario
                    }
                    return usuario.create({ nombre: nombre, correo: correo }, { transaction: t })
                        .then((nuevo) => {
                            return nuevo.id_usuario
                        })
                })
                .then((id) => {
                    idUsuario = id
                    return evento.findAll({
                        where: {
                            id_evento: idEvento
                        },
                        transaction: t,
                        lock: t.LOCK.UPDATE
                    })
                })
                .then((eventos) => {
                    if (eventos.length === 0) {
                        var errorEvento = new Error('El evento no existe')
                        errorEvento.controlado = true
                        throw errorEvento
                    }
                    eventoComprado = eventos[0]
                    if (eventoComprado.boletos_disponibles < cantidad) {
                        var errorBoletos = new Error('No hay suficientes boletos disponibles')
                        errorBoletos.controlado = true
                        throw errorBoletos
                    }
                    total = Number((cantidad * eventoComprado.precio).toFixed(2))
                    return compra.create({
                        id_usuario: idUsuario,
                        id_evento: idEvento,
                        cantidad: cantidad,
                        total: total
                    }, { transaction: t })
                })
                .then(() => {
                    return evento.update({
                        boletos_disponibles: eventoComprado.boletos_disponibles - cantidad
                    }, {
                        where: {
                            id_evento: idEvento
                        },
                        transaction: t
                    })
                })
                .then(() => {
                    return t.commit()
                })
                .catch((e) => {
                    return t.rollback().then(() => {
                        throw e
                    })
                })
        })
        .then(() => {
            console.log('Se registró la compra')
            res.redirect('/graciasCompra')
        })
        .catch((e) => {
            console.log("Error al registrar la compra:" + " " + e)
            if (e.controlado) {
                res.status(400).send(e.message)
            } else {
                res.status(500).send('Error al registrar la compra')
            }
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

module.exports = router;