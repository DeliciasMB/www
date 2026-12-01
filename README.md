# deliciasmb.com.ar

Sitio de [Delicias MB](https://github.com/DeliciasMB), panificados artesanales para comercios en 9 de Julio (Buenos Aires). Se publica con GitHub Pages en https://deliciasmb.github.io/www/ hasta que esté el dominio.

## Cómo funciona

- `index.html`: portada, beneficios, familias de productos, catálogo para armar el pedido, cómo trabajamos y contacto.
- `assets/catalogo.js`: **lista de productos**. Para sumar uno, agregá una línea en `productos` (ver el comentario al inicio). Para sumarle foto, subila a `assets/productos/` y poné la ruta en `foto`.
- `assets/pedido.js`: arma el pedido (cantidades, nombre del comercio, aclaraciones) y abre WhatsApp con el mensaje escrito, para Yamila o Delfina. No hay carrito ni pagos: el pedido queda guardado solo en el navegador de quien lo arma.
- `assets/site.css`: estilos con los tokens de marca (ver `DeliciasMB/.github-private/marca`).

## Pendiente

- Contratar `deliciasmb.com.ar` y agregar el archivo `CNAME` con `www.deliciasmb.com.ar`.
- Fotos de producto (hoy se ve un recuadro con el nombre).
- Confirmar con Yamila y Delfina las descripciones cortas de cada producto y cómo se piden (docena, unidad, bolsa).
