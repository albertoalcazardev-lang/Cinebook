var router = require('express').Router()
var {pelicula} = require('../conexion')

//ruta raíz
router.get('/', (req, res) => {
    res.render('pages/index')
})

//ruta para abrir la pagina de insertar
router.get('/insertarPelicula', (req, res) => {
    res.render('pages/insertarPelicula')
})

// ruta o petición para insertar una película nueva
router.post('/guardarPelicula', (req, res) => {
    pelicula.create(req.body)
    .then(() => {
        console.log('Se insertó correctamente la película')
        res.redirect('/listarPeliculas')
    })

    .catch((e) => {
        console.log('Error al insertar: ' + e)
    })
})

//ruta o petición para obtener todas las películas
router.get('/listarPeliculas', (req, res) => {
    pelicula.findAll()
    .then((data) => {
        res.render('pages/listarPeliculas', {peliculas: data})
    })
    .catch((e) => {
        console.log('Error en la consulta: ' + e)
    })
})

//ruta para buscar una película por su ID
router.get('/buscarPelicula/:idPelicula', (req, res) => {
    pelicula.findAll({
        where: {
            idPelicula: req.params.idPelicula
        }
    })
    .then((data) => {
        res.render('pages/modificarPelicula', {pelicula: data})
    })
    .catch((e) => {
        console.log('Error en la consulta: ' + e)
    })
})

//ruta para modificar una película
router.post('/modificarPelicula', (req, res) => {
    var idPelicula = req.body.idPelicula
    const peliculaModificada = {
        tituloPelicula: req.body.tituloPelicula,
        generoPelicula: req.body.generoPelicula,
        anioPelicula: req.body.anioPelicula
    }

    pelicula.update(peliculaModificada, {
        where: {
            idPelicula: idPelicula
        }
    })

    .then(() => {
        console.log('Película modificada exitosamente')
        res.redirect('/listarPeliculas')
    })
    .catch((e) => {
        console.log('Error al modificar: ' + e)
    })
})

//Ruta para eliminar una película
router.get('/eliminarPelicula/:idPelicula', (req, res) => {
    pelicula.destroy({
        where: {
            idPelicula: req.params.idPelicula
        }
    })

    .then(() => {
        console.log('Película eliminada exitosamente')
        res.redirect('/listarPeliculas')
    })
    .catch((e) => {
        console.log('Error al eliminar: ' + e)
    })
})

module.exports = router;
