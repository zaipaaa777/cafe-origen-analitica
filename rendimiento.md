Rendimiento - Cafe Origen Analitica v1.0

Tabla de complejidades del motor

primeraVenta: devuelve el primer registro, tiempo O(1), espacio O(1), acceso directo por indice ventas[0].
valorVenta: calcula cantidad por precio, tiempo O(1), espacio O(1), multiplicacion directa.
totalVendido: suma el total vendido, tiempo O(n), espacio O(1), un ciclo sobre ventas con acumulador.
unidadesVendidas: suma las unidades vendidas, tiempo O(n), espacio O(1), un ciclo sobre ventas.
ventaMayor: busca la venta de mayor valor, tiempo O(n), espacio O(1), recorre comparando con mayor.
ticketPromedio: calcula el promedio de ventas con cantidad mayor a 0, tiempo O(n), espacio O(1), un ciclo con contador de ventas validas.
ventasPorCiudad: suma lo vendido en una ciudad, tiempo O(n), espacio O(1), un ciclo y normalizacion por elemento.
totalPorCiudad: agrupa totales por ciudad, tiempo O(n), espacio O(k) donde k es la cantidad de ciudades.
unidadesPorProducto: agrupa unidades por producto, tiempo O(n), espacio O(p) donde p es la cantidad de productos.
topProductosPorValor: saca los k productos con mas valor, tiempo O(n + p log p), espacio O(p), acumula en un objeto y ordena.
ventasDelDia: filtra las ventas de una fecha, tiempo O(n), espacio O(n), crea un arreglo nuevo con las coincidencias.
totalCiudadCadena: calcula el total de una ciudad con map, filter y reduce, tiempo O(n), espacio O(n) por los arreglos intermedios en 4 pasadas.
totalCiudadUnaPasada: calcula el total de una ciudad con un solo for...of, tiempo O(n), espacio O(1), sin arreglos intermedios.
clientesRecurrentes (v0.2): busca clientes con mas de una compra por fuerza bruta, tiempo O(n^2), espacio O(n), ciclos anidados mas includes en peor caso.
clientesRecurrentesSet (v1.0): busca clientes recurrentes con dos Set, tiempo O(n), espacio O(n), un recorrido con has y add en tiempo constante promedio.
comprasPorCliente (v1.0): cuenta cuantas compras hizo cada cliente con un Map, tiempo O(n), espacio O(n), un recorrido con get y set.
clientesRecurrentesMap (v1.0): saca los recurrentes desde el Map de conteo, tiempo O(n), espacio O(n), un recorrido para contar y otro para filtrar.
comboRegaloBruta: busca dos productos que sumen el valor por fuerza bruta, tiempo O(n^2), espacio O(1), doble ciclo probando pares.
comboRegalo (v1.0): busca dos productos que sumen el valor usando un Map, tiempo O(n), espacio O(n), una sola pasada buscando el complemento valor menos precio.
productoEstrellaPorCiudad (v1.0): encuentra el producto mas frecuente en cada ciudad, tiempo O(n), espacio O(k * p), un Map por ciudad y seleccion del mayor.
primerClienteUnico (v1.0): busca el primer cliente con una sola compra en el orden original, tiempo O(n), espacio O(n), dos recorridos usando un Map.
mejorSemanaBruta: busca el bloque de k dias con mayor suma por fuerza bruta, tiempo O(n * k), espacio O(1), recalcula la suma desde cero en cada inicio.
mejorSemana (v1.0): busca el bloque de k dias con ventana deslizante, tiempo O(n), espacio O(1), suma el dia que entra y resta el que sale.
parMasCercano (v1.0): busca dos productos cuya suma sea la mayor sin pasar el presupuesto, tiempo O(n log n), espacio O(n), por el ordenamiento previo del catalogo antes del recorrido con dos punteros O(n).

Mediciones reales del MiniReto 9 (clientes recurrentes)
Con 1.000 ventas: la original tardo 2.637 ms, con Set tardo 0.108 ms y con Map tardo 0.118 ms.
Con 10.000 ventas: la original tardo 337.982 ms, con Set tardo 1.525 ms y con Map tardo 2.904 ms.
Con 100.000 ventas: con Set tardo 16.84 ms y con Map tardo 21.247 ms. La original no se corrio en este tamano porque ya en 16.000 tardaba casi un segundo y en 100.000 se disparaba demasiado.

Mediciones reales del MiniReto 11 (mejor semana con k = 7)
En los datos de septiembre la mejor semana inicia el dia 24 (indice 23) con un total de 3670 mil pesos.
Con 100.000 dias generados al azar, mejorSemanaBruta tardo 1.901 ms y mejorSemana con ventana deslizante tardo 1.323 ms, ambas dando exactamente el mismo resultado.

Comparacion v0.2 vs v1.0
Con 10.000 ventas: en la version anterior solo clientesRecurrentes tardaba 337.982 ms; en la v1.0 las funciones con Set y Map tardan menos de 3 ms.
Con 100.000 ventas: en la v0.2 se volvia inviable responder en menos de 5 segundos por culpa del ciclo doble. En la v1.0 el reporte completo con node src/reporte.js 100000 tardo 155.351 ms en total, y ese tiempo ya incluye generar las 100.000 ventas en memoria.

Proyeccion a 1.000.000 de ventas
En la v0.2, tomando como base los 871.46 ms que tardo clientesRecurrentes con 16.000 ventas, la proyeccion a 1.000.000 de ventas era de unos 3404 segundos (cerca de 57 minutos).
En la v1.0, como las funciones con Set y Map son lineales O(n), si en 100.000 ventas tardaron 16.84 ms y 21.247 ms, para 1.000.000 de ventas se proyecta entre 170 ms y 220 ms aproximadamente.

Intercambio entre tiempo y memoria
Pasar de O(n^2) a O(n) en clientesRecurrentes me dio una mejora enorme en tiempo de respuesta para lotes grandes, pero a cambio ahora se gasta memoria extra O(n) para guardar los clientes vistos en el Set o el conteo en el Map. Es un cambio que vale completamente la pena porque en el reporte final v1.0 ninguna funcion quedo en O(n^2) y responde en una fraccion de segundo.