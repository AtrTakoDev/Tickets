var express = require('express');
var router = express.Router();

router.get('/', (req, res) => {
    res.render('pages/index');
});

router.get('/paginaeventos', (req, res) => {
    res.render('pages/paginaeventos');
})

router.get('/admin', (req, res) => {
    res.render('pages/admin');
})

router.get('/comprarboleto', (req, res) => {
    res.render('pages/comprarboleto');
})

router.get('/oppadmin', (req, res) => {
    res.render('pages/oppadmin');
})
module.exports = router;