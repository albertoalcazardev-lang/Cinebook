var sequelize = require('sequelize')
var peliculaModelo = require('./models/pelicula')

var opciones = { dialect: 'mysql', logging: false }
var conexion = process.env.DATABASE_URL
    ? new sequelize.Sequelize(process.env.DATABASE_URL, opciones)
    : new sequelize.Sequelize(process.env.DB_NAME || 'cinebook', process.env.DB_USER || 'root', process.env.DB_PASSWORD || '', {
        ...opciones,
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3306
    })

var pelicula = peliculaModelo(conexion)
conexion.sync({ force: false }).catch((error) => {
    console.error('No se pudo conectar a MySQL:', error.message)
    process.exit(1)
})

module.exports = { conexion, pelicula };

