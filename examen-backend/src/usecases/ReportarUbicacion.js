const Dron = require('../models/Dron');

class ReportarUbicacion {
  constructor({ dronDao, zonaDao }) {
    this.dronDao = dronDao;
    this.zonaDao = zonaDao;
  }

  execute(data) {
    const dron = Dron.crear(data);   // si es inválido lanza ValidationError y no se guarda nada
    this.dronDao.guardar(dron);

    let alerta = null;
    let menorDistancia = Infinity;

    for (const zona of this.zonaDao.listar()) {
      const distancia = zona.distanciaSiInfringe(dron);
      if (distancia !== null && distancia < menorDistancia) {
        menorDistancia = distancia;   
        alerta = {
          idZona: zona.idZona,
          nombre: zona.nombre,
          distanciaGPS: distancia,
          altura: dron.altura,
        };
      }
    }

    return { guardado: true, alerta };
  }
}

module.exports = ReportarUbicacion;