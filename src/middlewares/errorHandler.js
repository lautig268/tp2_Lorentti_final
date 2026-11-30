module.exports = (err, req, res, next) => {
  
  if (err.type === 'entity.parse.failed') return res.status(400).json({ guardado: false });
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
};