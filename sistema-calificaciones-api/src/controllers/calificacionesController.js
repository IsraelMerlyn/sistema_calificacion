const repo = require('../repositories/calificacionesRepository');

exports.crearCategoria = async (req, res) => {
    try {
        await repo.crearCategoria(req.body.idMateria, req.body.nombre, req.body.porcentaje);
        res.json({ success: true, mensaje: "Categoría creada (Ej. Reportes)" });
    } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.crearActividad = async (req, res) => {
    try {
        await repo.crearActividad(req.body.idCategoria, req.body.nombre, req.body.fecha);
        res.json({ success: true, mensaje: "Actividad creada (Ej. Práctica 1)" });
    } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.guardarNota = async (req, res) => {
    try {
        // En Nuxt: Si es check de participación mandas 100, si se quita el check mandas 0
        await repo.guardarNota(req.body.idInscripcion, req.body.idActividad, req.body.puntaje);
        res.json({ success: true, mensaje: "Nota guardada" });
    } catch (e) { res.status(500).json({ error: e.message }); }
};