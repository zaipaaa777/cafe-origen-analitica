// Importar los datos de ventas
const { ventas } = require("./datos");

// Importar las funciones de analítica
const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    valorVenta,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia
} = require("./analitica");


// Dar formato a los valores en pesos colombianos
function formatoPesos(valor) {
    return Number(valor || 0).toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });
}

console.log("\n       CAFÉ ORIGEN - REPORTE v0.1\n");

console.log("1. RESUMEN GENERAL\n");

const total = totalVendido(ventas);
const unidades = unidadesVendidas(ventas);
const mayor = ventaMayor(ventas);
const promedio = ticketPromedio(ventas);

console.log(`Total vendido:       ${formatoPesos(total)}`);
console.log(`Unidades vendidas:   ${unidades}`);

if (mayor) {
    console.log(`Venta más grande:    ${formatoPesos(valorVenta(mayor))}`);
    console.log(`Producto:            ${mayor.producto}`);
} else {
    console.log(`Venta más grande:    ${formatoPesos(0)}`);
    console.log("Producto:            N/A");
}

console.log(`Ticket promedio:     ${formatoPesos(promedio)}`);

console.log("\n2. VENTAS POR CIUDAD\n");
const ciudades = totalPorCiudad(ventas);
const tablaCiudades = Object.entries(ciudades).map(([ciudad, totalCiudad]) => ({
    Ciudad: ciudad,
    "Total vendido": formatoPesos(totalCiudad)
}));
console.table(tablaCiudades);

console.log("\n3. UNIDADES POR PRODUCTO\n");
const productos = unidadesPorProducto(ventas);
const tablaProductos = Object.entries(productos).map(([producto, cant]) => ({
    Producto: producto,
    "Unidades vendidas": cant
}));
console.table(tablaProductos);

console.log("\n4. TOP 3 PRODUCTOS POR VALOR\n");
const mejoresProductos = topProductosPorValor(ventas, 3);
const tablaTop = mejoresProductos.map((producto, posicion) => ({
    Posición: posicion + 1,
    Producto: producto.producto,
    "Dinero generado": formatoPesos(producto.total)
}));
console.table(tablaTop);

// Mostrar el resumen de un día específico
function mostrarResumenDia(fecha) {
    const ventasDia = ventasDelDia(ventas, fecha);

    console.log(`\nRESUMEN DEL DÍA: ${fecha}\n`);

    if (ventasDia.length === 0) {
        console.log("No se encontraron ventas para esta fecha.");
        console.log(`Total vendido: ${formatoPesos(0)}`);
        console.log("Unidades vendidas: 0");
        console.log(`Ticket promedio: ${formatoPesos(0)}`);
        return;
    }

    console.log(`Cantidad de ventas: ${ventasDia.length}`);
    console.log(`Total vendido: ${formatoPesos(totalVendido(ventasDia))}`);
    console.log(`Unidades vendidas: ${unidadesVendidas(ventasDia)}`);
    console.log(`Ticket promedio: ${formatoPesos(ticketPromedio(ventasDia))}`);
}


mostrarResumenDia("2026-09-01");


mostrarResumenDia("2026-09-07");
