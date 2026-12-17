// Calcular el valor total de una venta
function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

// Calcular el total vendido
function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total += valorVenta(venta);
    }

    return total;
}

// Calcular las unidades vendidas
function unidadesVendidas(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total += venta.cantidad;
    }

    return total;
}

// Encontrar la venta de mayor valor
function ventaMayor(ventas) {
    let mayor = null;

    for (const venta of ventas) {
        if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }

    return mayor;
}

// Calcular el ticket promedio
function ticketPromedio(ventas) {
    let total = 0;
    let contador = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta);
            contador++;
        }
    }

    if (contador === 0) {
        return 0;
    }

    return total / contador;
}

function ventasPorCiudad(ventas, ciudad) {
    let total = 0;
    const ciudadBuscada = normalizarCiudad(ciudad);

    for (const venta of ventas) {
        const ciudadVenta = normalizarCiudad(venta.ciudad);

        if (ciudadVenta === ciudadBuscada) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function totalVendidoM(ventas) {
    return ventas
        .map(venta => valorVenta(venta))
        .reduce((total, valor) => total + valor, 0);
}

function unidadesVendidasM(ventas) {
    return ventas
        .map(venta => venta.cantidad)
        .reduce((total, cantidad) => total + cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
    const ciudadBuscada = normalizarCiudad(ciudad);

    return ventas
        .filter(venta => normalizarCiudad(venta.ciudad) === ciudadBuscada)
        .map(venta => valorVenta(venta))
        .reduce((total, valor) => total + valor, 0);
}

function totalPorCiudad(ventas) {
    const nombresCiudades = {
        medellin: "Medellín",
        bogota: "Bogotá",
        cali: "Cali",
        pereira: "Pereira"
    };

    return ventas.reduce((acumulador, venta) => {
        const clave = normalizarCiudad(venta.ciudad);
        const ciudad = nombresCiudades[clave] || (typeof venta.ciudad === "string" ? venta.ciudad.trim() : "");

        acumulador[ciudad] = (acumulador[ciudad] || 0) + valorVenta(venta);
        return acumulador;
    }, {});
}

function unidadesPorProducto(ventas) {
    return ventas.reduce((acumulador, venta) => {
        const producto = venta.producto;
        acumulador[producto] = (acumulador[producto] || 0) + venta.cantidad;
        return acumulador;
    }, {});
}

function topProductosPorValor(ventas, k) {
    const limite = Math.max(0, k);

    const productos = ventas.reduce((acumulador, venta) => {
        const producto = venta.producto;
        acumulador[producto] = (acumulador[producto] || 0) + valorVenta(venta);
        return acumulador;
    }, {});

    return [...Object.entries(productos)]
        .map(([producto, total]) => ({ producto, total }))
        .sort((a, b) => b.total - a.total)
        .slice(0, limite);
}

// Normalizar los nombres de las ciudades de forma segura
function normalizarCiudad(ciudad) {
    if (typeof ciudad !== "string") return "";

    return ciudad
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

// Obtener las ventas realizadas en una fecha específica
function ventasDelDia(ventas, fecha) {
    return ventas.filter(venta => venta.fecha === fecha);
}


// NUEVAS FUNCIONES (v0.2 )


// Complejidad constante O(1) para comparar crecimiento
function primeraVenta(ventas, contador) {
    if (contador) contador.operaciones += 1;
    if (!Array.isArray(ventas) || ventas.length === 0) return null;
    return ventas[0];
}

// Versiones instrumentadas
function totalVendidoInstr(ventas, contador) {
    let total = 0;

    for (const venta of ventas) {
        if (contador) contador.operaciones += 1;
        total += valorVenta(venta);
    }

    return total;
}

function ventaMayorInstr(ventas, contador) {
    let mayor = null;

    for (const venta of ventas) {
        if (contador) contador.operaciones += 1;

        if (mayor === null) {
            mayor = venta;
            continue;
        }

        if (contador) contador.operaciones += 1;
        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }

    return mayor;
}

function totalPorCiudadInstr(ventas, contador) {
    const totales = {};

    for (const venta of ventas) {
        if (contador) contador.operaciones += 1;
        const clave = normalizarCiudad(venta.ciudad);
        totales[clave] = (totales[clave] || 0) + valorVenta(venta);
    }

    return totales;
}

// Clientes recurrentes - O(n^2) + includes
function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (
                ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)
            ) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes;
}

// Cadena de métodos (4 pasadas / arreglos intermedios)
function totalCiudadCadena(ventas, ciudad) {
    const objetivo = normalizarCiudad(ciudad);

    return ventas
        .map(v => ({ ...v, ciudadNorm: normalizarCiudad(v.ciudad) }))
        .filter(v => v.ciudadNorm === objetivo)
        .map(v => valorVenta(v))
        .reduce((acc, val) => acc + val, 0);
}

// Una sola pasada (sin arreglos intermedios)
function totalCiudadUnaPasada(ventas, ciudad) {
    const objetivo = normalizarCiudad(ciudad);
    let total = 0;

    for (const venta of ventas) {
        if (normalizarCiudad(venta.ciudad) === objetivo) {
            total += valorVenta(venta);
        }
    }

    return total;
}

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    primeraVenta,
    totalVendidoInstr,
    ventaMayorInstr,
    totalPorCiudadInstr,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada
};