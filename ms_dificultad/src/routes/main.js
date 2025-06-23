const readline = require('readline');

// Datos de niveles (podrían cargarse desde un archivo JSON)
const nivelesData = {
  niveles: [
    {
      id: 1,
      nombre: "Fácil",
      descripcion: "Preguntas básicas para empezar."
    },
    {
      id: 2,
      nombre: "Medio",
      descripcion: "Preguntas de dificultad intermedia."
    },
    {
      id: 3,
      nombre: "Difícil",
      descripcion: "Preguntas avanzadas para usuarios expertos."
    },
    {
      id: 4,
      nombre: "Extremo",
      descripcion: "Las preguntas están en inglés y tienen la mayor dificultad."
    }
  ]
};

// Configuración de readline
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Función para preguntar al usuario con validación
async function preguntar(pregunta, validacion = null) {
  while (true) {
    const respuesta = await new Promise(resolve => {
      rl.question(pregunta, resolve);
    });
    
    if (!validacion || validacion(respuesta)) {
      return respuesta.trim();
    }
    console.log("Entrada inválida. Por favor intente nuevamente.\n");
  }
}

// Mostrar los niveles disponibles
function mostrarNiveles() {
  console.log("\nNiveles disponibles:");
  nivelesData.niveles.forEach(nivel => {
    console.log(`[${nivel.id}] ${nivel.nombre} - ${nivel.descripcion}`);
  });
}

// Función principal
async function main() {
  console.log("=== Sistema de Selección de Nivel ===");

  // Obtener nombre de usuario
  const nombreUsuario = await preguntar(
    "Por favor ingrese su nombre de usuario: ",
    input => input.trim().length > 0
  );

  // Selección de nivel
  let nivelSeleccionado;
  mostrarNiveles();
  
  while (!nivelSeleccionado) {
    const seleccion = await preguntar(
      "\nIngrese el número del nivel deseado: ",
      input => !isNaN(input) && input.trim() !== ""
    );

    const idSeleccion = parseInt(seleccion, 10);
    nivelSeleccionado = nivelesData.niveles.find(n => n.id === idSeleccion);

    if (!nivelSeleccionado) {
      console.log("Número de nivel inválido. Los niveles disponibles son:");
      mostrarNiveles();
    }
  }

  // Confirmación
  const confirmacion = await preguntar(
    `\n¿Confirmar nivel "${nivelSeleccionado.nombre}"? (s/n): `,
    input => ['s', 'n', 'S', 'N'].includes(input.trim())
  );

  if (confirmacion.toLowerCase() === 's') {
    console.log("\n✔ Configuración guardada exitosamente:");
    console.log(`- Usuario: ${nombreUsuario}`);
    console.log(`- Nivel seleccionado: ${nivelSeleccionado.nombre}`);
    console.log(`- Descripción: ${nivelSeleccionado.descripcion}`);
    
    // Aquí podrías guardar los datos o pasarlos a otro módulo
    return { usuario: nombreUsuario, nivel: nivelSeleccionado };
  } else {
    console.log("\nSelección cancelada. No se guardaron cambios.");
    return null;
  }
}

// Ejecutar y manejar errores
main()
  .then(resultado => {
    if (resultado) {
      // Aquí puedes trabajar con el resultado
      console.log("\nProceso completado con éxito.");
    }
  })
  .catch(err => {
    console.error("⚠ Error:", err.message);
  })
  .finally(() => {
    rl.close();
    process.exit(0);
  });