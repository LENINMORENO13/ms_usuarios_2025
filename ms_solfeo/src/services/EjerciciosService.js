class EjerciciosService {
  static generarRitmico({ compas, nivel = 'medio', duracion = 4 }) {
    // TODO: validar inputs y lógica real
    return {
      compas,
      nivel,
      duracion: Number(duracion),
      ejercicio: [
        { figura: 'negra', duracion: 1 },
        { figura: 'corchea', duracion: 0.5 }
      ]
    };
  }

  static generarMelodico({ compas, escala = 'C mayor', ambitus = 'C4-C5', duracion = 4, clave = 'sol', alteraciones = false }) {
    // TODO: validar inputs y lógica real
    return {
      compas,
      escala,
      ambitus,
      duracion: Number(duracion),
      clave,
      alteraciones: alteraciones === 'true' || alteraciones === true,
      ejercicio: [
        { nota: 'C4', duracion: 'negra' },
        { nota: 'D4', duracion: 'corchea' }
      ]
    };
  }
}

module.exports = EjerciciosService;
