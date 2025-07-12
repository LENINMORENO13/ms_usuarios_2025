const fs = require("fs");
const CryptoJS = require("crypto-js");

const secretKey = "mi_secreto_super_seguro";

// Leer contenido cifrado del archivo .env.enc
const encrypted = fs.readFileSync(".env.enc", "utf-8");

// Descifrar
const bytes = CryptoJS.AES.decrypt(encrypted, secretKey);
const decrypted = bytes.toString(CryptoJS.enc.Utf8);

console.log("Contenido descifrado:");
console.log(decrypted);

// Opcional: escribir el contenido descifrado a un archivo .env para que tu app lo use
fs.writeFileSync(".env", decrypted);
