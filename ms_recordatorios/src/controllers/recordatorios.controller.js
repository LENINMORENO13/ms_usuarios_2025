let recordatorios = [];

exports.listar = async (req, reply) => {
  return reply.send(recordatorios);
};

exports.crear = async (req, reply) => {
  const { usuarioId, tipo, mensaje, fechaHora } = req.body;

  const nuevo = {
    id: recordatorios.length + 1,
    usuarioId,
    tipo,
    mensaje,
    fechaHora
  };

  recordatorios.push(nuevo);

  return reply.code(201).send({
    mensaje: 'Recordatorio creado correctamente',
    data: nuevo
  });
};

exports.actualizar = async (req, reply) => {
  const { id } = req.params;
  const { tipo, mensaje, fechaHora } = req.body;

  const index = recordatorios.findIndex(r => r.id === parseInt(id));
  if (index === -1) {
    return reply.status(404).send({ mensaje: 'Recordatorio no encontrado' });
  }

  recordatorios[index] = {
    ...recordatorios[index],
    tipo: tipo || recordatorios[index].tipo,
    mensaje: mensaje || recordatorios[index].mensaje,
    fechaHora: fechaHora || recordatorios[index].fechaHora
  };

  return reply.send({
    mensaje: `Recordatorio ${id} actualizado correctamente`,
    data: recordatorios[index]
  });
};

exports.eliminar = async (req, reply) => {
  const { id } = req.params;

  const index = recordatorios.findIndex(r => r.id === parseInt(id));
  if (index === -1) {
    return reply.status(404).send({ mensaje: 'Recordatorio no encontrado' });
  }

  const eliminado = recordatorios.splice(index, 1);

  return reply.send({
    mensaje: `Recordatorio ${id} eliminado correctamente`,
    eliminado: eliminado[0],
    timestamp: new Date().toISOString()
  });
};
