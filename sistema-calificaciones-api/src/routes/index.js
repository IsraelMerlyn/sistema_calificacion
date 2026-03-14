// src/routes/index.js
const express = require('express');
const router = express.Router();
const upload = require('../utils/uploadConfig');

// Importamos los controladores (Asegúrate de haber creado estos 4 archivos en src/controllers/)
const materias = require('../controllers/materiasController');
const alumnos = require('../controllers/alumnosController');
const asistencias = require('../controllers/asistenciasController');
const calif = require('../controllers/calificacionesController');

// 🟢 MÓDULO 1: MATERIAS
router.post('/materias', materias.crear);
router.get('/materias', materias.listar);

// 🟢 MÓDULO 2: ALUMNOS (Carga de Excel y Listado)
// router.post('/alumnos/cargar', upload.single('archivo'), alumnos.cargarCSV);
router.post('/alumnos/cargar', upload.any(), alumnos.cargarCSV);
router.get('/alumnos/materia/:idMateria', alumnos.listarPorMateria);

// 🟢 MÓDULO 3: ASISTENCIAS MANUALES
router.post('/asistencias', asistencias.registrarAsistencia);
router.get('/asistencias/materia/:idMateria/fecha/:fecha', asistencias.obtenerAsistencias);

// 🟢 MÓDULO 4: CALIFICACIONES (Categorías, Actividades y Notas)
router.post('/categorias', calif.crearCategoria);
router.post('/actividades', calif.crearActividad);
router.post('/notas', calif.guardarNota);

module.exports = router;