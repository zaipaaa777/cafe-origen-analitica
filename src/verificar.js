// Importar los datos
const { ventas } = require("./datos");

// Importar las funciones de analítica
const {
    totalVendido,
    unidadesVendidas,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
} = require("./analitica");

function verificar(nombre, ciclo, metodo) {
    if (JSON.stringify(ciclo) === JSON.stringify(metodo)) {
        console.log(`${nombre}: OK`);
    } else {
        console.log(`${nombre}: DIFERENTE`);
        console.log("Resultado con ciclo:", ciclo);
        console.log("Resultado con método:", metodo);
    }
}

const ordenOriginal = ventas.map(venta => venta.id);
const unaVenta = ventas.length > 0 ? [ventas[0]] : [];
const sinVentas = [];

console.log("\nTOTAL VENDIDO");
verificar("Total completo", totalVendido(ventas), totalVendidoM(ventas));
verificar("Total de una venta", totalVendido(unaVenta), totalVendidoM(unaVenta));
verificar("Total vacío", totalVendido(sinVentas), totalVendidoM(sinVentas));

console.log("\nUNIDADES VENDIDAS");
verificar("Unidades completas", unidadesVendidas(ventas), unidadesVendidasM(ventas));
verificar("Unidades de una venta", unidadesVendidas(unaVenta), unidadesVendidasM(unaVenta));
verificar("Unidades vacío", unidadesVendidas(sinVentas), unidadesVendidasM(sinVentas));

console.log("\nVENTAS POR CIUDAD");
const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

for (const ciudad of ciudades) {
    verificar(`Ventas en ${ciudad}`, ventasPorCiudad(ventas, ciudad), ventasPorCiudadM(ventas, ciudad));
}

verificar("Ciudad con una venta", ventasPorCiudad(unaVenta, "Medellín"), ventasPorCiudadM(unaVenta, "Medellín"));
verificar("Ciudad con arreglo vacío", ventasPorCiudad(sinVentas, "Medellín"), ventasPorCiudadM(sinVentas, "Medellín"));

console.log("\nTOTAL POR CIUDAD");
console.table(totalPorCiudad(ventas));

console.log("\nUNIDADES POR PRODUCTO");
console.table(unidadesPorProducto(ventas));

console.log("\nTOP 3 PRODUCTOS POR VALOR");
console.table(topProductosPorValor(ventas, 3));

const ordenFinal = ventas.map(venta => venta.id);
verificar("Orden original de las ventas", ordenOriginal, ordenFinal);