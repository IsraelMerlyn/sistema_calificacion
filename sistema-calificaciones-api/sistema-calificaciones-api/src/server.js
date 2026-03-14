const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Importamos TODAS las rutas desde index.js
const routes = require('./routes/index');
app.use('/api', routes);

app.use((req, res) => {
    res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.url}` });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor unificado corriendo en http://localhost:${PORT}`);
    console.log(`✅ Base de URL: http://localhost:${PORT}/api`);
});