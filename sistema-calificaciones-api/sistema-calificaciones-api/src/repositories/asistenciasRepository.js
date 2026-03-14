const { getConnection, sql } = require('../config/db');

exports.registrar = async (idInscripcion, fecha, estado) => {
    const pool = await getConnection();
    await pool.request()
        .input('idI', sql.Int, idInscripcion)
        .input('fec', sql.Date, fecha)
        .input('est', sql.NVarChar, estado)
        .query(`
            IF EXISTS (SELECT 1 FROM Asistencias WHERE id_inscripcion = @idI AND fecha = @fec)
                UPDATE Asistencias SET estado = @est WHERE id_inscripcion = @idI AND fecha = @fec;
            ELSE
                INSERT INTO Asistencias (id_inscripcion, fecha, estado) VALUES (@idI, @fec, @est);
        `);
};

exports.obtenerPorFecha = async (idMateria, fecha) => {
    const pool = await getConnection();
    const res = await pool.request()
        .input('idM', sql.Int, idMateria)
        .input('fec', sql.Date, fecha)
        .query(`
            SELECT a.id_asistencia, i.id_inscripcion, al.nombre_completo, a.estado
            FROM Asistencias a
            JOIN Inscripciones i ON a.id_inscripcion = i.id_inscripcion
            JOIN Alumnos al ON i.id_alumno = al.id_alumno
            WHERE i.id_materia = @idM AND a.fecha = @fec
        `);
    return res.recordset;
};