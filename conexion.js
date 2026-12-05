var fs = require('fs')
var path = require('path')
var sequelize = require('sequelize')
var peliculaModelo = require('./models/pelicula')

var envPath = path.join(__dirname, '.env')
if (fs.existsSync(envPath) && process.loadEnvFile) {
    process.loadEnvFile(envPath)
}

// Conexión con la BD (local por defecto, o TiDB Cloud con variables de entorno)
const usarSSL = Boolean(process.env.DB_HOST && process.env.DB_HOST !== 'localhost' && process.env.DB_HOST !== '127.0.0.1')

const conexion = new sequelize(
    process.env.DB_NAME || 'cinebook',
    process.env.DB_USER || 'admin',
    process.env.DB_PASSWORD || '1234',
    {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || '3306',
        dialect: 'mysql',
        ...(usarSSL ? {
            dialectOptions: {
                ssl: {
                    minVersion: 'TLSv1.2',
                    rejectUnauthorized: true
                }
            }
        } : {})
    }
);

const pelicula = peliculaModelo(conexion);

// se conecta y verifica que la información es correcta
conexion.sync({force:false})
.then(() => {
    console.log('Conectado correctamente a la BD')
})
.catch((e) => {
    console.log('Error en la conexion: '+e)
});

module.exports = {
    pelicula
}
