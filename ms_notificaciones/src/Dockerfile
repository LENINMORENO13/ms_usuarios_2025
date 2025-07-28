FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY index.js ./index.js
COPY servicios/ ./servicios

EXPOSE 443

CMD ["node", "index.js"]
