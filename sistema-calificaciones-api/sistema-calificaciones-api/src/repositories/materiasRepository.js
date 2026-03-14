const { getConnection, sql } = require('../config/db');

exports.crear = async (nombre, idDocente) => {
    const pool = await getConnection();
    await pool.request()
        .input('nom', sql.NVarChar, nombre)
        .input('idD', sql.Int, idDocente)
        .query('INSERT INTO Materias (nombre, id_docente) VALUES (@nom, @idD)');
};

exports.obtenerTodas = async () => {
    const pool = await getConnection();
    const res = await pool.request().query('SELECT * FROM Materias');
    return res.recordset;
};