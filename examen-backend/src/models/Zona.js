function distanciaGPS(lat1, lon1, lat2, lon2) {
  const R = 6371000; // radio terrestre en metros
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const lat1Rad = lat1 * Math.PI / 180;
  const lat2Rad = lat2 * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1Rad) * Math.cos(lat2Rad) *
    Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

const DISTANCIA_MAXIMA = 120;

class Zona {
  constructor({ idZona, nombre, latitud, longitud, alturaMaxima }) {
    this.idZona = idZona;
    this.nombre = nombre;
    this.latitud = latitud;
    this.longitud = longitud;
    this.alturaMaxima = alturaMaxima;
  }

  
  distanciaSiInfringe(dron) {
    const distancia = distanciaGPS(this.latitud, this.longitud, dron.latitud, dron.longitud);
    return distancia < DISTANCIA_MAXIMA && dron.altura < this.alturaMaxima ? distancia : null;
  }
}

module.exports = Zona;