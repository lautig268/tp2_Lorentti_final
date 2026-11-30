const { getDronDao, getZonaDao } = require('./daoFactory');
const ReportarUbicacion = require('../usecases/ReportarUbicacion');
const ListarDrones = require('../usecases/ListarDrones');

module.exports = {
  getReportarUbicacion: () => new ReportarUbicacion({ dronDao: getDronDao(), zonaDao: getZonaDao() }),
  getListarDrones: () => new ListarDrones({ dronDao: getDronDao() }),
};