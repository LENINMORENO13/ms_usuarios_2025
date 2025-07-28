const fs = require("fs");
const CryptoJS = require("crypto-js");

const envContent = fs.readFileSync(".env", "utf-8");
const secretKey = "mi_secreto_super_seguro";

const encrypted = CryptoJS.AES.encrypt(envContent, secretKey).toString();
fs.writeFileSync(".env.enc", encrypted);

console.log("Archivo .env cifrado y guardado como .env.enc");
