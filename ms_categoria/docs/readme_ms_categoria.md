Microservicio Categorias (ms_categoria)

1. 📝 Descripción General
El microservicio de categorías gestiona los tipos de preguntas utilizados que se va a mostrar en la aplicación Solfeapp.
Permite crear, listar y eliminar categorías de preguntas. Este servicio es autónomo y forma parte de una arquitectura de microservicios conectados por APIs REST.

La comunicación se realiza mediante HTTPS con certificados digitales autofirmados, lo que garantiza la confidencialidad de las conexiones.


2. 🧩 Arquitectura y Diagrama Funcional

🔁 Comunicación
REST (síncrono): Para operaciones CRUD desde el cliente o gateway API.

Puede ser consumido por otros microservicios como:

ms_usuarios (preferencias por categoría)

ms_estadisticas (uso de categorías en ejercicios)

🔄 Flujo Funcional

Cliente (app/web) 
    ↓
API Gateway / Cliente REST
    ↓
ms_categoria (Fastify + MongoDB)
    ↓
Base de datos (colección: categorias)


3. 🔌 Endpoints Disponibles

Método	Ruta	Descripción
GET	/api/categorias	Lista todas las categorías
POST	/api/categorias	Crea una nueva categoría musical
DELETE	/api/categorias/:id	Elimina una categoría por su ID

Ejemplo de Request/Response

✅ Crear una categoría
curl -k -X POST https://localhost:3000/api/categorias \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Jazz"}'

✅ Obtener categorías
curl -k https://localhost:3000/api/categorias

✅ Eliminar categoría
curl -k -X DELETE https://localhost:3000/api/categorias/<id>
4. 🗃️ Diagrama de Base de Datos (MongoDB)
La colección principal es categorias, que almacena los géneros musicales disponibles.

Campo	Tipo	Descripción
_id	ObjectId	Identificador único de la categoría
nombre	String	Nombre único de la categoría
createdAt	Date	Fecha de creación
updatedAt	Date	Fecha de última actualización


5. 🚀 Manual de Despliegue - Microservicio ms_categoria

✅ Prerrequisitos
Node.js v22 o superior

MongoDB local corriendo en mongodb://localhost:27017

Certificados .pem generados manualmente o con KeyStore Explorer

Carpeta /cert con los archivos:

cert.pem (certificado público)

key.pem (clave privada)

🗂️ Estructura del Proyecto

ms_categoria/
├── cert/
│   ├── cert.pem
│   └── key.pem
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   └── models/
├── index.js
├── db.js
└── package.json

📦 Dependencias principales
Paquete	Versión
fastify	^5.4.0
mongoose	^8.x.x
@fastify/swagger	^8.x.x
@fastify/swagger-ui	^2.x.x


6. 🔐 HTTPS y Seguridad

Este microservicio usa certificados HTTPS autofirmados para garantizar conexiones seguras.

Los certificados (cert.pem, key.pem) pueden ser generados con KeyStore Explorer o openssl.

Verifica que estén ubicados correctamente en la carpeta ./cert y referenciados en el archivo index.js.

Ejemplo en index.js:

https: {
  key: fs.readFileSync(path.join(__dirname, 'cert', 'key.pem')),
  cert: fs.readFileSync(path.join(__dirname, 'cert', 'cert.pem'))
}
⚠️ Navegadores y clientes pueden advertir sobre certificados autofirmados. Para desarrollo es aceptable.



7. 📘 Documentación Swagger

Una vez iniciado el microservicio, puedes acceder a la documentación Swagger en:

👉 https://localhost:3000/docs

Aquí encontrarás los endpoints documentados automáticamente gracias a Fastify y @fastify/swagger.



8. ⚙️ Comando para iniciar

node index.js

Verás en consola:

✅ Conexión a MongoDB exitosa
✅ Servidor corriendo en https://localhost:3000
📘 Documentación en https://localhost:3000/docs


9. 📅 Historial de Cambios

Fecha	Versión	Cambios Realizados
2025-08-04	1.0.0	Versión inicial: CRUD de categorías, MongoDB, HTTPS
