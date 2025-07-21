const EjerciciosService = require('../services/EjerciciosService');

class MelodicoController {
  static async getEjercicioMelodico(req, res) {
    try {
      const { compas, escala, ambitus, duracion, clave, alteraciones } = req.query;
      const ejercicio = EjerciciosService.generarMelodico({ compas, escala, ambitus, duracion, clave, alteraciones });
      // Enviar evento de estadística
      const Mensajeria = require('../utils/Mensajeria');
      Mensajeria.enviarEvento('estadisticas', {
        usuarioId: req.headers['x-user-id'] || 'anon',
        escala,
        categoria: 'musica',
      });
      res.json(ejercicio);
    } catch (error) {
      res.status(400).json({ codigo: 400, mensaje: error.message });
    }
  }
}

module.exports = MelodicoController;
