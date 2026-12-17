Bitacora v0.2 - Cafe Origen Analitica

Predicciones antes de medir (si n se multiplica por 10)
Si multiplico n por 10, espero que primeraVenta siga en 1 operacion porque solo mira el primer registro. Espero que totalVendido, ventaMayor y totalPorCiudad crezcan unas 10 veces porque recorren el arreglo una vez.

Traza de clientesRecurrentes con 5 ventas
Con 5 ventas el ciclo doble hace 10 comparaciones de pares (i con j). En general para n ventas hace n por (n menos 1) dividido 2 comparaciones. Ademas recurrentes.includes recorre el arreglo de recurrentes en cada coincidencia, lo que en el peor caso suma otro recorrido lineal y deja la funcion en O(n^2).

Mediciones y crecimiento
En las pruebas con 100, 1.000, 10.000 y 100.000 ventas, la funcion constante no crece y las lineales suben cerca de 10 veces por cada salto de 10 en n. En clientesRecurrentes con 1.000, 2.000, 4.000, 8.000 y 16.000 ventas, cada vez que duplico n el tiempo se multiplica mas o menos por 4.

Proyeccion a 1.000.000 de ventas
Las funciones lineales crecen unas 100 veces frente a 10.000 ventas. Para clientesRecurrentes, pasar de 16.000 a 1.000.000 es multiplicar n por 62.5, asi que el tiempo estimado se multiplica por 3906.25 sobre lo que me dio en 16.000.

Comparacion totalCiudadCadena vs totalCiudadUnaPasada
Con 10.000 ventas ambas devuelven el mismo total. totalCiudadCadena hace 4 pasadas y crea arreglos intermedios (O(4n) que se simplifica a O(n) en tiempo, pero O(n) en espacio). totalCiudadUnaPasada hace 1 solo ciclo sin arreglos intermedios (O(n) en tiempo y O(1) en espacio extra). Me quedo con totalCiudadUnaPasada para cuidar la memoria del servidor.

Riesgos y plan de optimizacion
Primero esta clientesRecurrentes por su crecimiento cuadratico, luego totalCiudadCadena y ventasDelDia por memoria intermedia, despues topProductosPorValor por ordenar y por ultimo las funciones O(n) de una pasada. Para mejorar clientesRecurrentes sin tocar el ciclo doble todavia, la idea es guardar un conteo o conjunto de clientes vistos en una sola pasada para no repetir comparaciones ni busquedas con includes.

Conclusion para la gerente
El reporte de clientes recurrentes se vuelve lento con el historial anual no porque el servidor sea malo, sino porque compara ventas entre si una y otra vez y revisa la lista de repetidos en cada vuelta; cuando hay muchas ventas ese trabajo se dispara.

Revision de un companero
Observacion: me dijeron que en la tabla faltaba aclarar que ventaMayor hace comparaciones extra por cada registro y que dejara claro el factor de 16.000 a 1.000.000. Respuesta: ajuste la explicacion de la formula y deje anotado que la comparacion con mayor suma trabajo dentro del mismo recorrido lineal.