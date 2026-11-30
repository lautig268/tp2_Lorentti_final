class DronDao {
  constructor() { this.drones = new Map(); }

  guardar(dron) {            
    this.drones.set(dron.id, dron);
    return dron;
  }

  listar() { return [...this.drones.values()]; }
}

module.exports = DronDao;