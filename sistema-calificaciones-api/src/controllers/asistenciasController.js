const repo = require('../repositories/asistenciasRepository');

exports.registrarAsistencia = async (req, res) => {
    try {
        // Recibe: { idInscripcion, fecha: "2026-03-14", estado: "Presente" }
        await repo.registrar(req.body.idInscripcion, req.body.fecha, req.body.estado);
        res.json({ success: true, mensaje: "Asistencia guardada" });
    } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.obtenerAsistencias = async (req, res) => {
    try {
        const data = await require('../repositories/asistenciasRepository').obtenerPorFecha(req.params.idMateria, req.params.fecha);
        res.json({ success: true, data });
    } catch (e) { 
        res.status(500).json({ error: e.message }); 
    }
};