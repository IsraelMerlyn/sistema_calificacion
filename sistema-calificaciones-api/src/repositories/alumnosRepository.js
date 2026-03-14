const { getConnection, sql } = require('../config/db');

exports.cargarMasivo = async (lista, idMateria) => {
    const pool = await getConnection();
    for (const al of lista) {
        const resAl = await pool.request()
            .input('mat', sql.NVarChar, al.matricula)
            .input('nom', sql.NVarChar, al.nombre)
            .query(`
                IF NOT EXISTS (SELECT 1 FROM Alumnos WHERE matricula = @mat)
                    INSERT INTO Alumnos (matricula, nombre_completo) OUTPUT INSERTED.id_alumno VALUES (@mat, @nom);
                ELSE
                    SELECT id_alumno FROM Alumnos WHERE matricula = @mat;
            `);
        
        const idA = resAl.recordset[0].id_alumno;

        await pool.request()
            .input('idA', sql.Int, idA)
            .input('idM', sql.Int, idMateria)
            .query(`
                IF NOT EXISTS (SELECT 1 FROM Inscripciones WHERE id_alumno = @idA AND id_materia = @idM)
                INSERT INTO Inscripciones (id_materia, id_alumno) VALUES (@idM, @idA);
            `);
    }
};

exports.obtenerPorMateria = async (idMateria) => {
    const pool = await getConnection();
    const res = await pool.request()
        .input('idM', sql.Int, idMateria)
        .query(`
            SELECT i.id_inscripcion, a.matricula, a.nombre_completo 
            FROM Alumnos a JOIN Inscripciones i ON a.id_alumno = i.id_alumno 
            WHERE i.id_materia = @idM ORDER BY a.nombre_completo ASC
        `);
    return res.recordset;
};