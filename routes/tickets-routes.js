var router = require('express').Router();
var { evento } = require('../conexion');

var passwordAdmin = 'admin123';

router.get('/', (req, res) => {
    res.render('pages/index');
});

router.get('/paginaeventos', (req, res) => {
    evento.findAll({
        order: [['fecha', 'ASC']]
    })
        .then((data) => {
            res.render('pages/paginaeventos', { eventos: data });
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e);
            res.status(500).send('Error en la consulta');
        });
});

router.get('/admin', (req, res) => {
    res.render('pages/admin');
});

router.post('/administracion', (req, res) => {
    if (req.body.password === passwordAdmin) {
        res.redirect('/oppadmin');
    } else {
        res.redirect('/admin');
    }
});

router.get('/oppadmin', (req, res) => {
    evento.findAll({
        order: [['fecha', 'ASC']]
    })
        .then((data) => {
            res.render('pages/oppadmin', { eventos: data });
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e);
            res.status(500).send('Error en la consulta');
        });
});

router.get('/insertarEvento', (req, res) => {
    res.render('pages/insertarEvento');
});

router.post('/guardarEvento', (req, res) => {
    evento.create(req.body)
        .then(() => {
            console.log('Se insertó el evento');
            res.redirect('/oppadmin');
        })
        .catch((e) => {
            console.log("Error al insertar:" + " " + e);
            res.status(500).send('Error al insertar');
        });
});

router.get('/buscarEvento/:id_evento', (req, res) => {
    evento.findAll({
        where: {
            id_evento: req.params.id_evento
        }
    })
        .then((data) => {
            res.render('pages/modificarEvento', { eventos: data });
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e);
            res.status(500).send('Error en la consulta');
        });
});

router.post('/modificarEvento', (req, res) => {
    var id_evento = req.body.id_evento;
    const eventoModificado = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        artista: req.body.artista,
        lugar: req.body.lugar,
        fecha: req.body.fecha,
        boletos_disponibles: req.body.boletos_disponibles,
        precio: req.body.precio
    };
    evento.update(eventoModificado, {
        where: {
            id_evento: id_evento
        }
    })
        .then(() => {
            console.log('Se modificó correctamente el evento');
            res.redirect('/oppadmin');
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e);
            res.status(500).send('Error en la consulta');
        });
});

router.get('/eliminarEvento/:id_evento', (req, res) => {
    evento.destroy({
        where: {
            id_evento: req.params.id_evento
        }
    })
        .then(() => {
            console.log('Se eliminó el evento');
            res.redirect('/oppadmin');
        })
        .catch((e) => {
            console.log("Error en la consulta:" + " " + e);
            res.status(500).send('Error en la consulta');
        });
});

router.get('/comprarboleto', (req, res) => {
    res.render('pages/comprarboleto');
});

module.exports = router;