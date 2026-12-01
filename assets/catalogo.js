/*
  Catálogo de Delicias MB.
  Para sumar un producto, agregá una línea en "productos" con:
    id:     identificador sin espacios ni tildes
    nombre: como se ve en la página y en el WhatsApp
    familia: una de las claves de "familias"
    detalle: frase corta (opcional)
    foto:   ruta a la foto, ej. "assets/productos/medialunas.jpg" (opcional; sin foto se ve un recuadro con el nombre)
*/
window.CATALOGO = {
  familias: {
    facturas: {
      nombre: "Facturas y bizcochos",
      detalle: "Para el mostrador de la mañana y para acompañar el mate.",
      color: "membrillo",
      foto: "assets/productos/familia-facturas.jpg"
    },
    pastafrolas: {
      nombre: "Pastafrolas",
      detalle: "Enteras, con el enrejado de siempre y tres dulces para elegir.",
      color: "masa",
      foto: "assets/productos/familia-pastafrolas.jpg"
    },
    panes: {
      nombre: "Panes dulces y budines",
      detalle: "Trenzas, roscas, pan dulce y budín, para vender enteros.",
      color: "cacao",
      foto: "assets/productos/familia-panes.jpg"
    }
  },

  productos: [
    { id: "medialunas",          nombre: "Medialunas",                     familia: "facturas",    detalle: "Doradas, para el café de la mañana.", foto: "assets/productos/medialunas.jpg" },
    { id: "facturitas",          nombre: "Facturitas",                     familia: "facturas",    detalle: "Surtidas y en tamaño chico." },
    { id: "bizcochos",           nombre: "Bizcochos",                      familia: "facturas",    detalle: "Para acompañar el mate." },
    { id: "palmeritas",          nombre: "Palmeritas",                     familia: "facturas",    detalle: "Hojaldre crocante y acaramelado." },
    { id: "matera",              nombre: "Matera",                         familia: "facturas",    detalle: "Clásica de panadería para la merienda." },
    { id: "cremona",             nombre: "Cremona",                        familia: "facturas",    detalle: "Hojaldrada, para cortar y compartir." },
    { id: "sacramentos",         nombre: "Sacramentos",                    familia: "facturas",    detalle: "La factura de siempre." },

    { id: "pastafrola-membrillo", nombre: "Pastafrola de membrillo",       familia: "pastafrolas", detalle: "La clásica.", foto: "assets/productos/pastafrola-membrillo.jpg" },
    { id: "pastafrola-batata",    nombre: "Pastafrola de batata",          familia: "pastafrolas", detalle: "Con dulce de batata." },
    { id: "pastafrola-ddl",       nombre: "Pastafrola de dulce de leche",  familia: "pastafrolas", detalle: "Con dulce de leche." },

    { id: "trenza-pastelera",    nombre: "Trenza con crema pastelera",     familia: "panes",       detalle: "Rellena de crema pastelera." },
    { id: "trenza",              nombre: "Trenza",                         familia: "panes",       detalle: "Masa dulce trenzada.", foto: "assets/productos/trenza.jpg" },
    { id: "rosca",               nombre: "Rosca",                          familia: "panes",       detalle: "Masa dulce en forma de rosca.", foto: "assets/productos/rosca.jpg" },
    { id: "pan-dulce",           nombre: "Pan dulce",                      familia: "panes",       detalle: "Con frutas y bañado en chocolate.", foto: "assets/productos/pan-dulce.jpg" },
    { id: "budin",               nombre: "Budín",                          familia: "panes",       detalle: "Entero, listo para vender." }
  ]
};
