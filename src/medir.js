const { generarVentasN } = require("./generador");
const { ventas: ventasDia1 } = require("./datos");
const {
    primeraVenta,
    totalVendidoInstr,
    ventaMayorInstr,
    totalPorCiudadInstr,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada
} = require("./analitica");

console.log("Recurrentes Día 1:", clientesRecurrentes(ventasDia1));

const tamanos = [100, 1000, 10000, 100000];
const tablaOperaciones = [];

for (const n of tamanos) {
    const datos = generarVentasN(n);

    const cPrimera = { operaciones: 0 };
    const cTotal = { operaciones: 0 };
    const cMayor = { operaciones: 0 };
    const cCiudad = { operaciones: 0 };

    primeraVenta(datos, cPrimera);
    totalVendidoInstr(datos, cTotal);
    ventaMayorInstr(datos, cMayor);
    totalPorCiudadInstr(datos, cCiudad);

    tablaOperaciones.push({
        n,
        primeraVenta: cPrimera.operaciones,
        totalVendido: cTotal.operaciones,
        ventaMayor: cMayor.operaciones,
        totalPorCiudad: cCiudad.operaciones
    });
}

console.log("\n=== OPERACIONES POR TAMAÑO (MiniReto 5) ===");
console.table(tablaOperaciones);

const tamanosRec = [1000, 2000, 4000, 8000, 16000];
console.log("\n=== TIEMPO CLIENTES RECURRENTES (MiniReto 6) ===");

for (const n of tamanosRec) {
    const datos = generarVentasN(n);
    const label = `n=${n}`;
    console.time(label);
    clientesRecurrentes(datos);
    console.timeEnd(label);
}

const datos10k = generarVentasN(10000);
const valCadena = totalCiudadCadena(datos10k, "Medellín");
const valPasada = totalCiudadUnaPasada(datos10k, "Medellín");
console.log("\n=== COMPARACIÓN totalCiudad (10.000 ventas) ===");
console.log({ valCadena, valPasada, iguales: valCadena === valPasada });