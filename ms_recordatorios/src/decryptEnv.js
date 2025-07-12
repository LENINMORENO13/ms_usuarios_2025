const fs = require('fs');
const CryptoJS = require('crypto-js');

const password = 'contrasena'; // la misma clave usada para encriptar
const encryptedEnv = fs.readFileSync('.env.enc', 'utf8');

// El primer bloque de 16 bytes es el IV (Vector de Inicialización)
const iv = CryptoJS.enc.Base64.parse(encryptedEnv.substring(0, 24)); // primeros 16 caracteres
const encryptedData = encryptedEnv.substring(24); // El resto es el texto cifrado

// Desencriptar
const bytes = CryptoJS.AES.decrypt(encryptedData, password, { iv: iv });
const decrypted = bytes.toString(CryptoJS.enc.Utf8);

// Cargar las variables en process.env
const lines = decrypted.split('\n');
for (const line of lines) {
  if (line.trim()) {
    const [key, value] = line.split('=');
    process.env[key] = value.trim();
  }
}

console.log('✅ Variables desencriptadas cargadas en process.env');
