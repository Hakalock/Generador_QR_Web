// Importar librerías
const QRCode = require('qrcode');
const readline = require('readline');

// Crear interfaz para leer datos desde la terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Función para crear el QR
function crearQR(texto, nombreArchivo) {
  QRCode.toFile(`${nombreArchivo}.png`, texto, {
    width: 300
  }, function (err) {
    if (err) {
      console.error("Error al crear el código QR:", err);
    } else {
      console.log(`El código QR ha sido creado y guardado como ${nombreArchivo}.png`);
    }
    rl.close();
  });
}

// Pedir datos al usuario
rl.question("Ingrese el nombre del archivo: ", function (nombreArchivo) {
  rl.question("Ingrese la dirección URL para crear su código QR: ", function (texto) {
    crearQR(texto, nombreArchivo);
  });
});
