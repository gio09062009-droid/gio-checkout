# Gio Checkout

Prototipo educativo de tienda online y checkout con simulación de pagos.

> **IMPORTANTE:** Este proyecto NO procesa pagos reales, no se conecta a bancos ni procesadores y no debe utilizarse para cobrar a clientes. Todos los productos, pedidos y resultados son de demostración.

## Funciones actuales

- Catálogo de productos ficticios en guaraníes.
- Carrito con cantidades y persistencia local en el navegador.
- Checkout de demostración con datos de contacto ficticios.
- Métodos ilustrativos: tarjeta de prueba y QR de demostración.
- Resultados simulados: aprobado, rechazado y pendiente.
- Diseño adaptable a teléfonos y computadoras.

## Estructura

```
gio-checkout/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   └── payments.js
└── README.md
```

## Probar localmente

Abrí `index.html` en un navegador moderno. Para publicar con GitHub Pages, entrá en **Settings → Pages**, elegí **Deploy from a branch**, seleccioná `main` (o la rama aprobada del proyecto) y carpeta `/ (root)`.

## Seguridad y límites

- No ingresar datos reales de tarjetas, cuentas, contraseñas ni documentos.
- No hay cobros, transferencias, autorizaciones ni confirmaciones bancarias.
- El motor `js/payments.js` devuelve resultados ficticios para probar la interfaz.
- El carrito se guarda únicamente en el almacenamiento local del navegador.
- No hay backend ni base de datos en esta primera versión.

## Próximos pasos posibles

1. Revisar el prototipo en móvil y escritorio.
2. Aprobar el prototipo y publicarlo en GitHub Pages.
3. Diseñar un backend de pruebas separado antes de cualquier integración con un proveedor real.
4. Para pagos reales en el futuro, usar una cuenta comercial válida del comercio y la documentación oficial del proveedor elegido.

© 2026 Gio Web Studio · Prototipo de demostración.