/*
  Catálogo de Delicias MB.
  Para sumar un producto, agregá una línea en "productos" con:
    id:      identificador sin espacios ni tildes
    nombre:  como se ve en la página
    familia: una de las claves de "familias" (es el filtro donde aparece)
    detalle: frase corta (opcional)
    foto:    ruta a la foto, ej. "assets/productos/medialunas.jpg" (opcional; sin foto se ve un recuadro con el nombre)
  La cantidad de productos de cada filtro se cuenta sola.
*/
window.CATALOGO = {
  familias: {
    facturas:    { nombre: "Facturas",          color: "membrillo" },
    pastafrolas: { nombre: "Pastafrolas",       color: "masa" },
    bizcochos:   { nombre: "Bizcochos",         color: "cacao" },
    materas:     { nombre: "Materas",           color: "membrillo" },
    salado:      { nombre: "Salado",            color: "masa" },
    budines:     { nombre: "Budines",           color: "cacao" },
    pandulce:    { nombre: "Pan dulce",         color: "membrillo" },
    roscas:      { nombre: "Roscas y trenzas",  color: "masa" }
  },

  productos: [
    { id: "facturitas",           nombre: "Facturitas",                          familia: "facturas",    detalle: "Surtidas y en tamaño chico." },
    { id: "medialunas",           nombre: "Medialunas",                          familia: "facturas",    detalle: "Doradas, para el café de la mañana.", foto: "assets/productos/medialunas.jpg" },

    { id: "pastafrola-membrillo", nombre: "Pastafrola de membrillo",             familia: "pastafrolas", detalle: "La clásica.", foto: "assets/productos/pastafrola-membrillo.jpg" },
    { id: "pastafrola-ddl",       nombre: "Pastafrola de dulce de leche",        familia: "pastafrolas" },
    { id: "pastafrola-batata",    nombre: "Pastafrola de batata",                familia: "pastafrolas" },

    { id: "palmeritas",           nombre: "Palmeritas",                          familia: "bizcochos",   detalle: "Hojaldre crocante y acaramelado." },
    { id: "bizcochos",            nombre: "Bizcochos",                           familia: "bizcochos",   detalle: "Para acompañar el mate." },

    { id: "matera-chips",         nombre: "Torta matera con chips de chocolate", familia: "materas" },
    { id: "matera-marmolada",     nombre: "Torta matera marmolada",              familia: "materas" },
    { id: "matera-vainilla",      nombre: "Torta matera de vainilla",            familia: "materas" },

    { id: "sacramentos",          nombre: "Sacramentos",                         familia: "salado" },
    { id: "cremona",              nombre: "Cremona",                             familia: "salado",      detalle: "Hojaldrada, para cortar y compartir." },

    { id: "budin-marmolado",      nombre: "Budín marmolado",                     familia: "budines" },
    { id: "budin-chips",          nombre: "Budín con chips de chocolate",        familia: "budines" },

    { id: "pan-dulce",            nombre: "Pan dulce con frutas",                familia: "pandulce",    foto: "assets/productos/pan-dulce.jpg" },

    { id: "rosca-pascua",         nombre: "Rosca de Pascua",                     familia: "roscas" },
    { id: "rosca-ddl",            nombre: "Rosca con dulce de leche",            familia: "roscas",      foto: "assets/productos/rosca.jpg" },
    { id: "trenza",               nombre: "Trenza clásica",                      familia: "roscas",      foto: "assets/productos/trenza.jpg" },
    { id: "trenza-ddl",           nombre: "Trenza con dulce de leche",           familia: "roscas" },
    { id: "trenza-pastelera",     nombre: "Trenza con crema pastelera",          familia: "roscas" }
  ]
};
