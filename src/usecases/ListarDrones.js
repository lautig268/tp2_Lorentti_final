class ListarDrones {
  constructor({ dronDao }) {
    this.dronDao = dronDao;
  }

  execute() {
    return this.dronDao.listar();
  }
}

module.exports = ListarDrones;