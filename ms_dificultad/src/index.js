const fs = require("fs");
const CryptoJS = require("crypto-js");
const dotenv = require("dotenv");

const secretKey = "mi_secreto_super_seguro";

const envPath = "./.env";
const encEnvPath = "../.env.enc";
const keyPath = "./key.pem";
const certPath = "./cert.pem";

function decryptEnv() {
  if (!fs.existsSync(envPath)) {
    if (!fs.existsSync(encEnvPath)) {
      console.error(`Archivo ${encEnvPath} no encontrado. Abortando.`);
      process.exit(1);
    }
    const encrypted = fs.readFileSync(encEnvPath, "utf-8");
    const bytes = CryptoJS.AES.decrypt(encrypted, secretKey);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    fs.writeFileSync(envPath, decrypted);
    console.log(".env creado desde .env.enc");
  }
}

decryptEnv();
dotenv.config({ path: envPath });

const fastify = require("fastify")({
  logger: true,
  https: {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath),
  },
});

const fastifyMongoDB = require("@fastify/mongodb");
const dificultadRoutes = require("./Routes/dificultad.routes");

fastify.register(fastifyMongoDB, {
  url: process.env.MONGO_URL || "mongodb://localhost:27017/ms-dificultad",
});

fastify.register(dificultadRoutes, { prefix: "/dificultad" });

const start = async () => {
  try {
    await fastify.listen({ port: parseInt(process.env.PORT) || 3001, host: "0.0.0.0" });
    console.log(`Servidor corriendo en https://localhost:${process.env.PORT || 3001}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
