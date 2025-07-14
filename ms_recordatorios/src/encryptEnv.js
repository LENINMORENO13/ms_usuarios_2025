const fs = require('fs');
const CryptoJS = require('crypto-js');

const envData = fs.readFileSync('.env', 'utf8');  // tu archivo .env original
const password = 'clave-secreta'; // reemplázalo con tu propia clave segura

const encrypted = CryptoJS.AES.encrypt(envData, password).toString();
fs.writeFileSync('.env.enc', encrypted);

console.log('✅ Archivo .env encriptado correctamente -> .env.enc');
