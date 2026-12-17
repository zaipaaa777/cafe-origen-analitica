# Café Origen — Motor de Analítica (v1.0)

Motor de analítica en Node.js para procesar ventas de café, generar historiales de prueba, medir rendimiento y responder consultas comerciales en tiempo lineal.

 Qué responde este proyecto

- Resumen de ventas: total vendido, unidades, venta mayor y ticket promedio.
- Desgloses por ciudad, por producto y top $k$ por valor.
- Clientes recurrentes (comparación entre fuerza bruta $O(n^2)$ y soluciones con `Set` y `Map` en $O(n)$).
- Campañas comerciales: combo de regalo por complemento, par más cercano al presupuesto, producto estrella por ciudad y primer cliente único para cupón.
- Estacionalidad: mejor semana de ventas con ventana deslizante.

 Cómo ejecutarlo desde cero

1. Clona el repositorio:
   
   git clone [https://github.com/zaipaaa777/cafe-origen-analitica.git]
   (https://github.com/zaipaaa777/cafe-origen-analitica.git)
   cd cafe-origen-analitica