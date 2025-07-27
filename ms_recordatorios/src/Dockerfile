# Imagen base
FROM node:18

# Crear directorio de la app
WORKDIR /usr/src/app

# Copiar archivos del proyecto
COPY . .

# Instalar dependencias
RUN npm install

# Desencriptar el .env.enc
RUN node decryptEnv.js

# Exponer el puerto HTTPS
EXPOSE 3000

# Comando para iniciar el servidor
CMD ["node", "index.js"]
