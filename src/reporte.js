// Importar los datos base, catálogo y generador
const { ventas: ventasDia1 } = require("./datos");
const { catalogo, ventasDiarias } = require("./catalogo");
const { generarVentasN } = require("./generador");

// Importar funciones optimizadas de analítica (ninguna O(n^2))
const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    valorVenta,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentesSet,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemana,
    parMasCercano
} = require("./analitica");

// Dar formato a los valores en pesos colombianos
function formatoPesos(valor) {
    return Number(valor || 0).toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });
}

// Leer parámetro opcional: node src/reporte.js 100000
const argCantidad = process.argv[2];
const cantidadGenerada = argCantidad ? Number(argCantidad) : null;
const usarGenerador = Number.isInteger(cantidadGenerada) && cantidadGenerada > 0;
const ventas = usarGenerador ? generarVentasN(cantidadGenerada) : ventasDia1;

console.time("Tiempo total reporte v1.0");

console.log("\n       CAFÉ ORIGEN - REPORTE v1.0");
console.log(`       Origen de datos: ${usarGenerador ? `${cantidadGenerada.toLocaleString("es-CO")} ventas generadas` : "12 ventas reales (Día 1)"}\n`);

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

console.log("\n5. CLIENTES RECURRENTES (Set - O(n))\n");
const recurrentes = clientesRecurrentesSet(ventas);
console.log(`Total clientes recurrentes: ${recurrentes.length}`);
console.log("Muestra (máx. 15):", recurrentes.slice(0, 15));

console.log("\n6. PRODUCTO ESTRELLA POR CIUDAD (Frecuencias - O(n))\n");
const estrellas = productoEstrellaPorCiudad(ventas);
const tablaEstrellas = Object.entries(estrellas).map(([ciudad, info]) => ({
    Ciudad: ciudad,
    "Producto estrella": info.producto,
    Apariciones: info.apariciones
}));
console.table(tablaEstrellas);

console.log("\n7. COMBO DE REGALO SUGERIDO ($87.000)\n");
const combo = comboRegalo(catalogo, 87000);
if (combo) {
    console.log(`Combo encontrado: ${combo[0].producto} (${formatoPesos(combo[0].precio)}) + ${combo[1].producto} (${formatoPesos(combo[1].precio)}) = ${formatoPesos(combo[0].precio + combo[1].precio)}`);
} else {
    console.log("No existe combinación exacta para $87.000");
}

console.log("\n8. PAR MÁS CERCANO AL PRESUPUESTO ($100.000)\n");
const par = parMasCercano(catalogo, 100000);
if (par) {
    console.log(`Mejor par: ${par[0].producto} (${formatoPesos(par[0].precio)}) + ${par[1].producto} (${formatoPesos(par[1].precio)}) = ${formatoPesos(par[0].precio + par[1].precio)}`);
} else {
    console.log("No hay combinación dentro del presupuesto.");
}

console.log("\n9. CLIENTE PARA CUPÓN (Primer cliente único - O(n))\n");
const clienteCupon = primerClienteUnico(ventas);
console.log(`Cliente seleccionado: ${clienteCupon || "Ninguno"}`);

console.log("\n10. MEJOR SEMANA DE SEPTIEMBRE (Ventana deslizante - O(n))\n");
const semana = mejorSemana(ventasDiarias, 7);
if (semana) {
    console.log(`Inicia el día ${semana.inicio + 1} (índice ${semana.inicio}) con un total de $${semana.total} mil COP`);
}

// Mostrar el resumen de un día específico solo cuando se usan datos del Día 1
if (!usarGenerador) {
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
}

console.log("");
console.timeEnd("Tiempo total reporte v1.0");