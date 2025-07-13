const fastify = require('../index');
const { afterAll, describe, test, expect } = require('@jest/globals');

// Silenciar logs
jest.spyOn(console, 'log').mockImplementation(() => {});
jest.spyOn(console, 'error').mockImplementation(() => {});

afterAll(() => {
  fastify.close();
});

describe('Microservicio de Notificaciones', () => {
  test('✅ Envío individual exitoso (email)', async () => {
    const res = await fastify.inject({
      method: 'POST',
      url: '/notificar',
      payload: {
        tipo: 'email',
        destino: 'jfhermoza@pucesi.edu.ec',
        mensaje: 'Hola!',
        fecha: '2025-07-01',
        hora: '10:00'
      }
    });

    expect([200, 207]).toContain(res.statusCode);
    expect(res.json()).toHaveProperty('detalles');
  });

  test('✅ Envío masivo mixto (email + whatsapp)', async () => {
    const res = await fastify.inject({
      method: 'POST',
      url: '/notificar',
      payload: [
        {
          tipo: 'email',
          destino: 'mariaperez200014@hotmail.com',
          mensaje: 'Correo masivo',
          fecha: '2025-07-01',
          hora: '10:00'
        },
        {
          tipo: 'whatsapp',
          destino: 'whatsapp:+593997849993',
          mensaje: 'Whats masivo',
          fecha: '2025-07-01',
          hora: '10:10'
        }
      ]
    });

    expect([200, 207]).toContain(res.statusCode);
    expect(res.json().detalles).toHaveLength(2);
  });

  test('❌ Tipo no válido', async () => {
    const res = await fastify.inject({
      method: 'POST',
      url: '/notificar',
      payload: {
        tipo: 'sms',
        destino: '0999999999',
        mensaje: 'Mensaje',
        fecha: '2099-01-01',
        hora: '12:00'
      }
    });

    expect(res.statusCode).toBe(207);
    expect(res.json().detalles[0]).toHaveProperty('errores');
  });

  test('❌ Faltan datos', async () => {
    const res = await fastify.inject({
      method: 'POST',
      url: '/notificar',
      payload: {
        tipo: 'email',
        destino: '',
        mensaje: ''
      }
    });

    expect(res.statusCode).toBe(207);
    expect(res.json().detalles[0]).toHaveProperty('errores');
  });

  test('✅ GET convierte a POST', async () => {
    const res = await fastify.inject({
      method: 'GET',
      url: '/notificar?tipo=email&destino=yo@correo.com&mensaje=desdeGet&fecha=2099-01-01&hora=10:00'
    });

    expect([200, 207]).toContain(res.statusCode);
    expect(res.json()).toHaveProperty('detalles');
  });

  test('❌ GET con error lanza 500 si falla internamente', async () => {
    const res = await fastify.inject({
      method: 'GET',
      url: '/notificar?tipo=email' // incompleto
    });

    expect([207, 400, 500]).toContain(res.statusCode);
  });
});
