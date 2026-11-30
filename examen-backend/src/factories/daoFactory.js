const DronDao = require('../dao/DronDao');
const ZonaDao = require('../dao/ZonaDao');


let dronDao;
let zonaDao;

module.exports = {
 getDronDao: () => (dronDao = dronDao || new DronDao()),
 getZonaDao: () => (zonaDao = zonaDao || new ZonaDao()),
};