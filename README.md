# deliciasmb.com.ar

Sitio de [Delicias MB](https://github.com/DeliciasMB), panificados artesanales para comercios en 9 de Julio (Buenos Aires). Se publica con GitHub Pages en https://deliciasmb.github.io/www/ hasta que esté el dominio.

## Cómo funciona

- `index.html`: portada, beneficios, familias de productos, catálogo, cómo trabajamos y contacto. Es una vidriera: no se vende ni se arman pedidos desde el sitio; el contacto es por WhatsApp.
- `assets/catalogo.js`: **lista de productos**. Para sumar uno, agregá una línea en `productos` (ver el comentario al inicio). Para sumarle foto, subila a `assets/productos/` y poné la ruta en `foto`.
- `assets/vidriera.js`: arma las familias, la cinta y el catálogo con filtros a partir de `catalogo.js`.
- `assets/instagram.js` + `assets/instagram/`: publicaciones que se muestran en "Seguinos en Instagram" (copia tomada el 01/12/2026; para sumar una, ver el comentario del archivo).
- `assets/productos/`: fotos de producto y de familias, tomadas del Instagram de Delicias MB.
- `assets/bromatologia-qr.svg`: QR al registro de Delicias MB en Bromatología de la Municipalidad de 9 de Julio (el mismo de las etiquetas): https://apps.9dejulio.gov.ar/bromatologia/insp1.php/?id=60&id2=4
- `assets/site.css`: estilos con los tokens de marca (ver `DeliciasMB/.github-private/marca`).

## Pendiente

- Contratar `deliciasmb.com.ar` y agregar el archivo `CNAME` con `www.deliciasmb.com.ar`.
- Fotos de los productos que todavía no tienen (facturitas, bizcochos, palmeritas, matera, cremona, sacramentos, pastafrolas de batata y dulce de leche, trenza con crema pastelera, budín).
- Decidir si la sección de Instagram se actualiza sola (API de Instagram o widget) o a mano.
- Confirmar con Yamila y Delfina las descripciones cortas de cada producto.
