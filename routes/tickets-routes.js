var router = require('express').Router();
var {evento} = require('../conexion')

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

module.exports = router;
