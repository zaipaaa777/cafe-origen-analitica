const PRODUCTOS = [
    { producto: "Origen Huila 500 g", precio: 42000 },
    { producto: "Origen Nariño 250 g", precio: 26000 },
    { producto: "Origen Sierra 500 g", precio: 45000 },
    { producto: "Prensa francesa", precio: 95000 },
    { producto: "Molino manual", precio: 120000 }
];

const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira"];

function generarVentasN(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error("n debe ser un entero mayor o igual a 0");
    }

    const totalClientes = Math.max(1, Math.floor(n / 3));
    const ventas = [];

    for (let i = 0; i < n; i++) {
        const item = PRODUCTOS[Math.floor(Math.random() * PRODUCTOS.length)];
        const ciudad = CIUDADES[Math.floor(Math.random() * CIUDADES.length)];
        const clienteNum = Math.floor(Math.random() * totalClientes) + 1;
        const cliente = "C" + String(clienteNum).padStart(2, "0");
        const cantidad = Math.floor(Math.random() * 5) + 1;
        const dia = String((i % 28) + 1).padStart(2, "0");

        ventas.push({
            id: i + 1,
            fecha: `2026-09-${dia}`,
            cliente,
            producto: item.producto,
            ciudad,
            cantidad,
            precio: item.precio
        });
    }

    return ventas;
}

module.exports = { generarVentasN };