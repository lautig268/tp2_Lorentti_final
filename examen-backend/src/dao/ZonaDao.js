const Zona = require('../models/Zona');

class ZonaDao {
  constructor() {
    this.zonas = [
      new Zona({ idZona: 'Z01', nombre: 'Helipuerto', latitud: -34.6037, longitud: -58.3816, alturaMaxima: 150 }),
      new Zona({ idZona: 'Z02', nombre: 'Hospital', latitud: -34.6060, longitud: -58.3850, alturaMaxima: 100 }),
      new Zona({ idZona: 'Z03', nombre: 'Central eléctrica', latitud: -34.6095, longitud: -58.3920, alturaMaxima: 120 }),
      new Zona({ idZona: 'Z04', nombre: 'Predio de seguridad', latitud: -34.5982, longitud: -58.3731, alturaMaxima: 80 }),
    ];
  }

  listar() { return this.zonas; }
}

module.exports = ZonaDao;