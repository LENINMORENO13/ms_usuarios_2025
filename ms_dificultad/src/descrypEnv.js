const fs = require("fs");
const CryptoJS = require("crypto-js");

const secretKey = "mi_secreto_super_seguro";

const encrypted = fs.readFileSync(".env.enc", "utf-8");


const bytes = CryptoJS.AES.decrypt(encrypted, secretKey);
const decrypted = bytes.toString(CryptoJS.enc.Utf8);

fs.writeFileSync(".env", decrypted);
console.log("Archivo .env generado desde .env.enc");
