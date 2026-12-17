// Importar arreglo "ventas" de datos.js
const { ventas } = require("./datos");

console.log("Cantidad total de registros:", ventas.length);
console.log("Primer registro:", ventas.length > 0 ? ventas[0] : null);
console.log("Ultimo registro:", ventas.length > 0 ? ventas[ventas.length - 1] : null);
console.log("Producto comprado de venta #4:", ventas[3] ? ventas[3].producto : "No disponible");

console.table(ventas);
