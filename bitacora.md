Bitacora v1.0 - Cafe Origen Analitica

MiniReto 9 - Clientes recurrentes optimizado
Entender: la entrada es un arreglo de ventas con campo cliente y la salida es un arreglo sin repetidos con los clientes que compraron mas de una vez; no debe modificar el arreglo original y con 100.000 ventas debe responder en menos de un segundo.
Ejemplos y casos borde: con las 12 ventas del dia 1 devuelve C01, C02 y C03; con arreglo vacio o una sola venta devuelve arreglo vacio; si nadie repite compra devuelve arreglo vacio.
Fuerza bruta: clientesRecurrentes compara pares con dos ciclos anidados y usa includes, lo que da O(n^2) en tiempo; con 1.000 ventas tardo 2.637 ms y con 10.000 subio a 337.982 ms.
Optimizar: en vez de comparar cada venta contra todas las demas, guardo los clientes ya vistos en un Set y los repetidos en otro Set, o cuento cuantas compras lleva cada uno en un Map. Asi cada busqueda es O(1) en promedio.
Implementar y probar: compare las tres versiones con el dia 1 y con 5.000 ventas generadas (ordenando antes de comparar) y dieron exactamente lo mismo. En 100.000 ventas Set tardo 16.84 ms y Map 21.247 ms.
Intercambio tiempo vs memoria: gano muchisima velocidad bajando de O(n^2) a O(n) en tiempo, a cambio de gastar O(n) de memoria extra para guardar el Set o el Map de clientes.

MiniReto 10 - Complementos y frecuencias
Traza comboRegalo con 87.000 en el catalogo:

    Origen Nariño 250 g (26.000): complemento 61.000, no esta en el Map, guardo 26.000.

    Origen Huila 500 g (42.000): complemento 45.000, no esta en el Map, guardo 42.000.

    Origen Sierra 500 g (45.000): complemento 42.000, si esta en el Map (Origen Huila 500 g). Retorno Origen Huila 500 g y Origen Sierra 500 g.
    Pruebas: 87.000 da Origen Huila 500 g + Origen Sierra 500 g; 61.000 da Origen Nariño 250 g + Taza de ceramica; 999.999 da null.
    productoEstrellaPorCiudad usa un Map por ciudad para contar apariciones de cada producto y devuelve el de mayor frecuencia; en caso de empate gana el primero que alcanzo esa frecuencia.
    primerClienteUnico recorre una vez para llenar el Map de frecuencias y una segunda vez en orden original para devolver el primero con conteo 1 (C04 en el dia 1).
    Complejidad: comboRegalo, productoEstrellaPorCiudad y primerClienteUnico son O(n) en tiempo porque recorren sus datos una o dos veces con busquedas en Map en tiempo constante promedio.

MiniReto 11 - Ventana deslizante y dos punteros
Tres primeras posiciones de la ventana en septiembre (k = 7):
Posicion 0 (dias 1 al 7): 320 + 410 + 280 + 390 + 510 + 620 + 700 = 3230.
Posicion 1 (dias 2 al 8): 3230 - 320 + 300 = 3210.
Posicion 2 (dias 3 al 9): 3210 - 410 + 290 = 3090.
Resultado de septiembre: mejor semana inicia el dia 24 (indice 23) con un total de 3670 mil COP. En 100.000 dias coinciden fuerza bruta (1.901 ms) y ventana deslizante (1.323 ms).
Traza parMasCercano con presupuesto 100.000 (catalogo ordenado: 18k, 26k, 35k, 42k, 45k, 79k, 95k, 120k):
izq=0 (18k), der=7 (120k): suma 138k > 100k, muevo der hacia la izquierda para bajar la suma.
izq=0 (18k), der=6 (95k): suma 113k > 100k, muevo der a 5.
izq=0 (18k), der=5 (79k): suma 97k <= 100k, guardo mejor par (Filtros + Huila 1 kg = 97k) y muevo izq a 1 para intentar acercarme mas.
izq=1 (26k), der=5 (79k): suma 105k > 100k, muevo der a 4.
izq=1 (26k), der=4 (45k): suma 71k <= 100k, no supera 97k, muevo izq a 2.
izq=2 (35k), der=4 (45k): suma 80k <= 100k, no supera 97k, muevo izq a 3.
izq=3 (42k), der=4 (45k): suma 87k <= 100k, no supera 97k, muevo izq a 4 y termina.
Pruebas: 100.000 da Filtros de papel x100 + Origen Huila 1 kg (97.000); 140.000 da Origen Sierra 500 g + Prensa francesa (140.000); 40.000 da null.
Complejidad: mejorSemana es O(n) porque cada dia entra y sale una sola vez; parMasCercano es O(n log n) por el ordenamiento previo aunque el barrido con dos punteros sea O(n).

MiniReto 12 - Cierre v1.0 y resumen de los 12 retos
En el reporte v1.0 integre todas las optimizaciones con soporte para ejecutarlo con datos reales o con n ventas por parametro (node src/reporte.js 100000). El reporte completo con 100.000 ventas tardo 155.351 ms (incluyendo generar los datos), muy por debajo de los 5 segundos exigidos, y ninguna funcion usada en el reporte es O(n^2).
Resumen semanal:
MiniRetos 1 a 4: base de datos del dia 1, exploracion, funciones de calculo, normalizacion de ciudades y verificacion ciclos vs metodos (v0.1).
MiniRetos 5 a 8: generador de n ventas, instrumentacion de operaciones, clientesRecurrentes O(n^2), comparacion totalCiudad y proyeccion en RENDIMIENTO.md (v0.2).
MiniReto 9: metodo de 6 fases y optimizacion de clientes recurrentes a O(n) con Set y Map.
MiniReto 10: comboRegalo por complementos, productoEstrellaPorCiudad y primerClienteUnico con Map en O(n).
MiniReto 11: mejorSemana con ventana deslizante O(n) y parMasCercano con dos punteros O(n log n).
MiniReto 12: reporte v1.0 parametrizable, README de producto, RENDIMIENTO.md actualizado y bitacora completa.