const express = require('express');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(express.json());

app.use('/drones', require('./routes/drones.routes'));

app.use((req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));
app.use(errorHandler);

module.exports = app;