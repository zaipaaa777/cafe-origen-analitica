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


// FUNCIONES v0.2 (INSTRUMENTACIÓN Y RECORRIDOS)


function primeraVenta(ventas, contador) {
    if (contador) contador.operaciones += 1;
    if (!Array.isArray(ventas) || ventas.length === 0) return null;
    return ventas[0];
}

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

// Fuerza bruta O(n^2) + includes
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

function totalCiudadCadena(ventas, ciudad) {
    const objetivo = normalizarCiudad(ciudad);

    return ventas
        .map(v => ({ ...v, ciudadNorm: normalizarCiudad(v.ciudad) }))
        .filter(v => v.ciudadNorm === objetivo)
        .map(v => valorVenta(v))
        .reduce((acc, val) => acc + val, 0);
}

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


// MINIRETO 9: CLIENTES RECURRENTES O(n)


function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        const cliente = venta.cliente;
        if (vistos.has(cliente)) {
            recurrentes.add(cliente);
        } else {
            vistos.add(cliente);
        }
    }

    return Array.from(recurrentes);
}

function comprasPorCliente(ventas) {
    const conteo = new Map();

    for (const venta of ventas) {
        const cliente = venta.cliente;
        conteo.set(cliente, (conteo.get(cliente) || 0) + 1);
    }

    return conteo;
}

function clientesRecurrentesMap(ventas) {
    const conteo = comprasPorCliente(ventas);
    const recurrentes = [];

    for (const [cliente, cantidad] of conteo.entries()) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}


// MINIRETO 10: COMPLEMENTOS Y FRECUENCIAS


function comboRegaloBruta(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (
                catalogo[i].producto !== catalogo[j].producto &&
                catalogo[i].precio + catalogo[j].precio === valor
            ) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }
    return null;
}

function comboRegalo(catalogo, valor) {
    const vistos = new Map();

    for (const item of catalogo) {
        const complemento = valor - item.precio;

        if (vistos.has(complemento)) {
            const anterior = vistos.get(complemento);
            if (anterior.producto !== item.producto) {
                return [anterior, item];
            }
        }

        if (!vistos.has(item.precio)) {
            vistos.set(item.precio, item);
        }
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const nombresCiudades = {
        medellin: "Medellín",
        bogota: "Bogotá",
        cali: "Cali",
        pereira: "Pereira"
    };

    const porCiudad = new Map();

    for (const venta of ventas) {
        const clave = normalizarCiudad(venta.ciudad);
        const ciudad = nombresCiudades[clave] || (typeof venta.ciudad === "string" ? venta.ciudad.trim() : "");

        if (!porCiudad.has(ciudad)) {
            porCiudad.set(ciudad, new Map());
        }

        const conteoProd = porCiudad.get(ciudad);
        conteoProd.set(venta.producto, (conteoProd.get(venta.producto) || 0) + 1);
    }

    const resultado = {};

    for (const [ciudad, conteoProd] of porCiudad.entries()) {
        let mejorProducto = null;
        let maxFrecuencia = 0;

        // Regla de desempate: gana el primero en aparecer con la mayor frecuencia
        for (const [producto, freq] of conteoProd.entries()) {
            if (freq > maxFrecuencia) {
                maxFrecuencia = freq;
                mejorProducto = producto;
            }
        }

        resultado[ciudad] = { producto: mejorProducto, apariciones: maxFrecuencia };
    }

    return resultado;
}

function primerClienteUnico(ventas) {
    const conteo = comprasPorCliente(ventas);

    for (const venta of ventas) {
        if (conteo.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }

    return null;
}


// MINIRETO 11: VENTANA DESLIZANTE Y DOS PUNTEROS


function mejorSemanaBruta(dias, k) {
    if (!Array.isArray(dias) || k <= 0 || k > dias.length) return null;

    let maxTotal = -Infinity;
    let inicioMejor = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let suma = 0;
        for (let j = 0; j < k; j++) {
            suma += dias[i + j];
        }
        if (suma > maxTotal) {
            maxTotal = suma;
            inicioMejor = i;
        }
    }

    return { inicio: inicioMejor, total: maxTotal };
}

function mejorSemana(dias, k) {
    if (!Array.isArray(dias) || k <= 0 || k > dias.length) return null;

    let sumaVentana = 0;
    for (let i = 0; i < k; i++) {
        sumaVentana += dias[i];
    }

    let maxTotal = sumaVentana;
    let inicioMejor = 0;

    for (let i = k; i < dias.length; i++) {
        sumaVentana += dias[i] - dias[i - k];
        if (sumaVentana > maxTotal) {
            maxTotal = sumaVentana;
            inicioMejor = i - k + 1;
        }
    }

    return { inicio: inicioMejor, total: maxTotal };
}

function parMasCercano(catalogo, presupuesto) {
    if (!Array.isArray(catalogo) || catalogo.length < 2) return null;

    const ordenados = [...catalogo].sort((a, b) => a.precio - b.precio);
    let izq = 0;
    let der = ordenados.length - 1;
    let mejorSuma = -1;
    let mejorPar = null;

    while (izq < der) {
        const suma = ordenados[izq].precio + ordenados[der].precio;

        if (suma <= presupuesto) {
            if (suma > mejorSuma && ordenados[izq].producto !== ordenados[der].producto) {
                mejorSuma = suma;
                mejorPar = [ordenados[izq], ordenados[der]];
            }
            izq++;
        } else {
            der--;
        }
    }

    return mejorPar;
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
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    comboRegaloBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
};