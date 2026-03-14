const service = require('../services/archivoService');
const repo = require('../repositories/alumnosRepository');

exports.cargarCSV = async (req, res) => {
    try {
      const archivoRecibido = req.files ? req.files[0] : null;

if (!archivoRecibido) {
    return res.status(400).json({ success: false, mensaje: "No llego ningun archivo" });
}

const total = await service.procesarCSV(archivoRecibido.path, req.body.idMateria);
        res.json({ success: true, mensaje: `Cargados ${total} alumnos` });
    } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.listarPorMateria = async (req, res) => {
    try { res.json({ success: true, data: await repo.obtenerPorMateria(req.params.idMateria) }); } 
    catch (e) { res.status(500).json({ error: e.message }); }
};