# Imagen base oficial de Node.js LTS
FROM node:18-alpine

#Crear y establecer el directorio de trabajo
WORKDIR /app

#Copiar los archivos necesarios al contenedor
COPY package*.json ./
COPY certs/ ./certs/
COPY src/ ./src/
COPY docs ./docs/

#Instalar dependencias
RUN npm install --omit=dev

# Copiar el archivo .env desde el volumen externo al entorno del contenedor (se monta en docker-compose)
COPY .env .env

# Exponer el puerto (por si se desea usar en cloud)
EXPOSE 3000

#Comando para ejecutar el microservicio
CMD [ "node", "src/index.js" ]
