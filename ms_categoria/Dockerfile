# Imagen base
FROM node:20

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos al contenedor
COPY package*.json ./
RUN npm install

COPY . .

# Exponer puerto HTTPS (usaremos 3443)
EXPOSE 3443

# Comando para iniciar el servidor
CMD ["node", "index.js"]
