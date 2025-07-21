const express = require('express');
const router = express.Router();
const RitmicoController = require('../controllers/RitmicoController');

router.get('/', RitmicoController.getEjercicioRitmico);
module.exports = router;