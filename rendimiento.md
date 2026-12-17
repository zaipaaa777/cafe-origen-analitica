Rendimiento - Cafe Origen Analitica v0.2

Funciones del motor (n = 10.000)
primeraVenta: devuelve el primer registro, tiempo O(1), espacio O(1), acceso directo por indice, 1 operacion.
valorVenta: calcula cantidad por precio, tiempo O(1), espacio O(1), multiplicacion directa, 1 operacion por venta.
totalVendido: suma el total vendido, tiempo O(n), espacio O(1), un ciclo con acumulador, cerca de 10.000 operaciones.
unidadesVendidas: suma unidades, tiempo O(n), espacio O(1), un ciclo sobre ventas, cerca de 10.000 operaciones.
ventaMayor: busca la venta de mayor valor, tiempo O(n), espacio O(1), recorre y compara con mayor, cerca de 20.000 operaciones.
ticketPromedio: calcula promedio de ventas con cantidad mayor a 0, tiempo O(n), espacio O(1), un ciclo con contador, cerca de 10.000 operaciones.
ventasPorCiudad: suma ventas de una ciudad, tiempo O(n), espacio O(1), un ciclo y normalizacion, cerca de 10.000 operaciones.
totalPorCiudad: agrupa totales por ciudad, tiempo O(n), espacio O(k) donde k es el numero de ciudades, cerca de 10.000 operaciones.
unidadesPorProducto: agrupa unidades por producto, tiempo O(n), espacio O(p) donde p es el numero de productos, cerca de 10.000 operaciones.
topProductosPorValor: saca los k productos con mas valor, tiempo O(n + p log p), espacio O(p), acumula y ordena, cerca de 10.000 operaciones.
ventasDelDia: filtra ventas por fecha, tiempo O(n), espacio O(n), crea arreglo filtrado, cerca de 10.000 operaciones.
totalCiudadCadena: calcula total por ciudad con map, filter y reduce, tiempo O(n) simplificado desde O(4n), espacio O(n) por arreglos intermedios, cerca de 40.000 operaciones.
totalCiudadUnaPasada: calcula total por ciudad con un for...of, tiempo O(n), espacio O(1), sin arreglos intermedios, cerca de 10.000 operaciones.
clientesRecurrentes: busca clientes con mas de una compra, tiempo O(n^2), espacio O(n), ciclos anidados mas includes en peor caso, revisar tiempo en medir.js.

Proyeccion a 1.000.000 de ventas
Las funciones O(n) suben alrededor de 100 veces frente a 10.000 ventas. clientesRecurrentes sube por el cuadrado del crecimiento y se estima multiplicando el tiempo de 16.000 ventas por 3906.25.

Riesgos de mayor a menor

    clientesRecurrentes por bloqueo de CPU en crecimiento cuadratico.

    totalCiudadCadena y ventasDelDia por consumo de memoria en arreglos intermedios.

    topProductosPorValor por costo de ordenamiento si crece el catalogo.

    Funciones de una sola pasada O(n) con riesgo bajo.

Plan de optimizacion
En clientesRecurrentes se repite comparar pares de ventas y buscar si el cliente ya estaba en recurrentes. La mejora consiste en llevar un registro de apariciones por cliente en una sola pasada para evitar busquedas repetidas.