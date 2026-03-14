const { getConnection, sql } = require('../config/db');

exports.crearCategoria = async (idMateria, nombre, porcentaje) => {
    const pool = await getConnection();
    await pool.request()
        .input('idM', sql.Int, idMateria).input('nom', sql.NVarChar, nombre).input('por', sql.Decimal(5,2), porcentaje)
        .query('INSERT INTO Categorias (id_materia, nombre, porcentaje) VALUES (@idM, @nom, @por)');
};

exports.crearActividad = async (idCategoria, nombre, fecha) => {
    const pool = await getConnection();
    await pool.request()
        .input('idC', sql.Int, idCategoria).input('nom', sql.NVarChar, nombre).input('fec', sql.Date, fecha)
        .query('INSERT INTO Actividades (id_categoria, nombre, fecha) VALUES (@idC, @nom, @fec)');
};

exports.guardarNota = async (idInscripcion, idActividad, puntaje) => {
    const pool = await getConnection();
    await pool.request()
        .input('idI', sql.Int, idInscripcion).input('idA', sql.Int, idActividad).input('pts', sql.Decimal(5,2), puntaje)
        .query(`
            IF EXISTS (SELECT 1 FROM Calificaciones WHERE id_inscripcion = @idI AND id_actividad = @idA)
                UPDATE Calificaciones SET puntaje = @pts WHERE id_inscripcion = @idI AND id_actividad = @idA;
            ELSE
                INSERT INTO Calificaciones (id_inscripcion, id_actividad, puntaje) VALUES (@idI, @idA, @pts);
        `);
};