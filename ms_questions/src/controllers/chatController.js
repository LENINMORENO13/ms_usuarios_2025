// Función que simula una respuesta de OpenAI
exports.simularRespuesta = (req, res) => {
    const { messages, model } = req.body;

    // Último mensaje del usuario
    const ultimoMensaje = messages?.length ? messages[messages.length - 1].content : 'Hola';

    // Simulación básica de respuesta
    const respuestaSimulada = {
        id: "chatcmpl-dummy123456",
        object: "chat.completion",
        created: Date.now(),
        model: model || "gpt-3.5-turbo",
        choices: [
            {
                index: 0,
                message: {
                    role: "assistant",
                    content: `Simulación de OpenAI: Respondí a tu mensaje "${ultimoMensaje}"`
                },
                finish_reason: "stop"
            }
        ],
        usage: {
            prompt_tokens: 10,
            completion_tokens: 20,
            total_tokens: 30
        }
    };

    res.json(respuestaSimulada);
};
