const repo = require('../repositories/materiasRepository');

exports.crear = async (req, res) => {
    try {
        await repo.crear(req.body.nombre, req.body.idDocente || 1);
        res.json({ success: true, mensaje: "Materia creada" });
    } catch (e) { res.status(500).json({ success: false, error: e.message }); }
};

exports.listar = async (req, res) => {
    try { res.json({ success: true, data: await repo.obtenerTodas() }); } 
    catch (e) { res.status(500).json({ success: false }); }
};