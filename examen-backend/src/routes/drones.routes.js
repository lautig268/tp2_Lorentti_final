const router = require('express').Router();
const controller = require('../controllers/drones.controller');

router.post('/', controller.reportar);
router.get('/', controller.listar);

module.exports = router;