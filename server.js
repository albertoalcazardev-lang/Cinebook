var express = require('express')
var peliculaRoutes = require('./routes/pelicula-routes')

var app = express()

app.set('view engine', 'ejs')
app.use(express.urlencoded({extended:true}))

app.use('/', peliculaRoutes)

var port = process.env.PORT || 3000
app.listen(port, () => {
    console.log(`Servidor corriendo en: http://localhost:${port}`);
});
