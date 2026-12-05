var sequelize = require("sequelize")

module.exports = (conexion) => {
    const PeliculaSchema = conexion.define("pelicula", {
        idPelicula: {
            field: "id",
            type: sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        tituloPelicula: {
            field: "titulo",
            type: sequelize.STRING(150),
            allowNull: false
        },
        generoPelicula: {
            field: "genero",
            type: sequelize.STRING(60),
            allowNull: false
        },
        anioPelicula: {
            field: "anio",
            type: sequelize.INTEGER,
            allowNull: false
        }
    }, { tableName: "peliculas", timestamps: false });
    return PeliculaSchema;
}
