const fs = require("fs");
const CryptoJS = require("crypto-js");

// Lee el archivo .env sin encriptar
const envContent = fs.readFileSync(".env", "utf-8");

// Llave para cifrar (puede ser una contraseña que guardes seguro)
const secretKey = "mi_secreto_super_seguro";

// Cifra el contenido del .env
const encrypted = CryptoJS.AES.encrypt(envContent, secretKey).toString();

// Guarda el resultado en un nuevo archivo
fs.writeFileSync(".env.enc", encrypted);

console.log("Archivo .env cifrado y guardado como .env.enc");
