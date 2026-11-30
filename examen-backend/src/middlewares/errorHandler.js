module.exports = (err, req, res, next) => {
  const status = err.status || 500;
  const errorMsg = err.status ? err.message : 'Error interno del servidor';
  if (!err.status) console.error(err);
  res.status(status).json({ errorMsg });
};
