# Cómo agregar contenido

## Fotos de un proyecto
1. Copia las fotos a img/proyectos/stickers/ (o la sección que sea).
2. Abre data/proyectos/stickers.json y escribe:

[
  {
    "nombre": "Stickers para cafetería",
    "descripcion": "",
    "fotos": ["cafe-1.jpg", "cafe-2.jpg"]
  },
  {
    "nombre": "Otro proyecto",
    "fotos": ["otro.jpg"]
  }
]

Separa los proyectos con coma. El último no lleva coma.

## Banner, descripción y etiquetas
En data/secciones.json:
"banner": "stickers.jpg"   (archivo dentro de img/banners/)
"descripcion": "Texto breve"
"etiquetas": ["Vinil", "Mate"]

## Reglas
- Nombres sin espacios ni acentos. Mayúsculas y minúsculas cuentan (.JPG no es .jpg).
- Reduce las fotos a unos 1600 px y quita la ubicación antes de subirlas.
- No subas documentos de clientes.
- Para probar en tu equipo usa la extensión Live Server de VS Code.
