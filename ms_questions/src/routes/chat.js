const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

// Simula endpoint de completions de OpenAI
router.post('/', chatController.simularRespuesta);

module.exports = router;
