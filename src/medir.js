const { generarVentasN } = require("./generador");
const { ventas: ventasDia1 } = require("./datos");
const { catalogo, ventasDiarias } = require("./catalogo");
const {
    
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap,
    comboRegaloBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
} = require("./analitica");

function igualesOrdenados(a, b) {
    const sa = [...a].sort();
    const sb = [...b].sort();
    return JSON.stringify(sa) === JSON.stringify(sb);
}


// MINIRETO 9: CLIENTES RECURRENTES

console.log("=== MINIRETO 9: VERIFICACIÓN ===");
const rOrigDia1 = clientesRecurrentes(ventasDia1);
const rSetDia1 = clientesRecurrentesSet(ventasDia1);
const rMapDia1 = clientesRecurrentesMap(ventasDia1);
console.log("Día 1 iguales:", igualesOrdenados(rOrigDia1, rSetDia1) && igualesOrdenados(rSetDia1, rMapDia1), rSetDia1);

const ventas5k = generarVentasN(5000);
const rOrig5k = clientesRecurrentes(ventas5k);
const rSet5k = clientesRecurrentesSet(ventas5k);
const rMap5k = clientesRecurrentesMap(ventas5k);
console.log("5.000 ventas iguales:", igualesOrdenados(rOrig5k, rSet5k) && igualesOrdenados(rSet5k, rMap5k), "total:", rSet5k.length);

console.log("\n=== MINIRETO 9: TIEMPOS ===");
for (const n of [1000, 10000, 100000]) {
    const datos = generarVentasN(n);

    if (n <= 10000) {
        console.time(`orig_${n}`);
        clientesRecurrentes(datos);
        console.timeEnd(`orig_${n}`);
    }

    console.time(`set_${n}`);
    clientesRecurrentesSet(datos);
    console.timeEnd(`set_${n}`);

    console.time(`map_${n}`);
    clientesRecurrentesMap(datos);
    console.timeEnd(`map_${n}`);
}


// MINIRETO 10: COMPLEMENTOS Y FRECUENCIAS

console.log("\n=== MINIRETO 10: PRUEBAS ===");
for (const valor of [87000, 61000, 999999]) {
    const bruta = comboRegaloBruta(catalogo, valor);
    const opt = comboRegalo(catalogo, valor);
    console.log(
        `comboRegalo(${valor}):`,
        opt ? `${opt[0].producto} + ${opt[1].producto}` : null,
        "| coincide bruta:",
        JSON.stringify(bruta?.map(x => x.producto)) === JSON.stringify(opt?.map(x => x.producto))
    );
}

console.log("Producto estrella por ciudad (Día 1):", productoEstrellaPorCiudad(ventasDia1));
console.log("Primer cliente único (Día 1):", primerClienteUnico(ventasDia1));


// MINIRETO 11: VENTANA DESLIZANTE Y DOS PUNTEROS

console.log("\n=== MINIRETO 11: PRUEBAS ===");
const semBruta = mejorSemanaBruta(ventasDiarias, 7);
const semOpt = mejorSemana(ventasDiarias, 7);
console.log("Septiembre k=7:", semOpt, "| coincide:", JSON.stringify(semBruta) === JSON.stringify(semOpt));

const dias100k = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 600) + 100);
console.time("mejorSemanaBruta_100k");
const b100k = mejorSemanaBruta(dias100k, 7);
console.timeEnd("mejorSemanaBruta_100k");

console.time("mejorSemana_100k");
const o100k = mejorSemana(dias100k, 7);
console.timeEnd("mejorSemana_100k");
console.log("100k coincide:", JSON.stringify(b100k) === JSON.stringify(o100k));

for (const presupuesto of [100000, 140000, 40000]) {
    const par = parMasCercano(catalogo, presupuesto);
    console.log(
        `parMasCercano(${presupuesto}):`,
        par ? `${par[0].producto} + ${par[1].producto} = ${par[0].precio + par[1].precio}` : null
    );
}