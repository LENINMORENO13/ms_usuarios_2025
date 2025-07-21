const EjerciciosService = require('../services/EjerciciosService');

class RitmicoController {
  static async getEjercicioRitmico(req, res) {
    try {
      const { compas, nivel, duracion } = req.query;
      const ejercicio = EjerciciosService.generarRitmico({ compas, nivel, duracion });
      // Enviar evento de estadística
      const Mensajeria = require('../utils/Mensajeria');
      Mensajeria.enviarEvento('estadisticas', {
        usuarioId: req.headers['x-user-id'] || 'anon',
        nivel,
        categoria: 'musica',
      });
      res.json(ejercicio);
    } catch (error) {
      res.status(400).json({ codigo: 400, mensaje: error.message });
    }
  }
}

module.exports = RitmicoController;