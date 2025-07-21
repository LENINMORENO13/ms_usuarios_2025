const express = require('express');
const router = express.Router();
const MelodicoController = require('../controllers/MelodicoController');

router.get('/', MelodicoController.getEjercicioMelodico);
module.exports = router;