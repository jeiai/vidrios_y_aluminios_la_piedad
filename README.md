# Vidrios y Aluminios La Piedad

Sitio web estatico para una empresa de vidrios y aluminios.

## Como abrirlo

Abre `index.html` en el navegador. No requiere instalacion ni servidor local.

## Que incluye

- Pagina principal para `Vidrios y Aluminios La Piedad`.
- Secciones de productos, catalogo, ubicacion con Google Maps y FAQ.
- Pagina interna por tipo de producto usando rutas con hash, por ejemplo `#producto/ventanas`.
- Cotizador en tiempo real para puertas, ventanas, canceles y fachadas.
- Registro local de clientes y cotizaciones en el navegador.
- Exportacion de clientes a CSV.
- Panel `Editar sitio` para cambiar nombre, correo, direccion, horario, texto principal, mapa, imagenes de catalogo e imagenes principales de productos.
- Chat local con base de conocimiento de preguntas frecuentes y terminos normales de servicio.

## Acceso administrador

El panel de edicion ya no aparece para visitantes. Para entrar, abre:

```text
https://tu-sitio.onrender.com/#admin-login
```

Contrasena inicial:

```text
LaPiedadAdmin2026!
```

Puedes cambiarla en `app.js`, en la constante `ADMIN_PASSWORD`.

Nota: esta proteccion oculta el panel visualmente en un sitio estatico. Como el codigo esta publicado en GitHub, no es seguridad real. Para seguridad real necesitas backend, base de datos y autenticacion.

## Correos

El navegador no puede enviar correos reales por si solo desde un sitio estatico. Por eso el sitio tiene dos caminos:

1. Si configuras EmailJS en el panel, intenta enviar la cotizacion automaticamente.
2. Si no hay configuracion, abre un correo prellenado dirigido al cliente y al negocio.

Para EmailJS, crea un servicio y una plantilla que acepte estas variables:

- `to_email`
- `business_email`
- `customer_name`
- `customer_phone`
- `customer_email`
- `quote_total`
- `quote_details`

## Datos locales

El contenido editable y los clientes se guardan en `localStorage` del navegador. Para una base de datos compartida entre varios dispositivos o para envio de correo 100% automatico, el siguiente paso es agregar un backend.
