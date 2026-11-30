const ValidationError = require('../errors/ValidationError');

class Dron {
  constructor({ id, latitud, longitud, altura }) {
    this.id = id;
    this.latitud = latitud;
    this.longitud = longitud;
    this.altura = altura;
    this.fechaActualizacion = new Date().toISOString();
  }

  static crear(data) {
    if (!data || typeof data !== 'object') throw new ValidationError('Body inválido');
    const { id, latitud, longitud, altura } = data;

    if (typeof id !== 'string' || !/^[A-Za-z0-9]{6}$/.test(id))
      throw new ValidationError('id inválido');
    if (typeof latitud !== 'number' || !Number.isFinite(latitud))
      throw new ValidationError('latitud inválida');
    if (typeof longitud !== 'number' || !Number.isFinite(longitud))
      throw new ValidationError('longitud inválida');
    if (typeof altura !== 'number' || !Number.isFinite(altura) || altura < 0)
      throw new ValidationError('altura inválida');

    return new Dron({ id, latitud, longitud, altura });
  }
}

module.exports = Dron;