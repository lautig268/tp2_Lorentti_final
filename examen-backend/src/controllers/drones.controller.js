const { getReportarUbicacion, getListarDrones } = require('../factories/usecaseFactory');
const ValidationError = require('../errors/ValidationError');

exports.reportar = (req, res, next) => {
  try {
    res.status(200).json(getReportarUbicacion().execute(req.body));
  } catch (e) {
    if (e instanceof ValidationError) return res.status(400).json({ guardado: false });
    next(e);
  }
};

exports.listar = (req, res, next) => {
  try {
    res.status(200).json(getListarDrones().execute());
  } catch (e) {
    next(e);
  }
};