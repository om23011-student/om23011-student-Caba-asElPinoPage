// src/data/videos.js

// ------------------------------------------------------------------
// Lista centralizada de videos alojados en Supabase Storage
// (bucket público "alpino-media").
//
// Campos:
//   - titulo / descripcion: textos visibles en la tarjeta.
//   - etiqueta:    píldora corta que categoriza el video.
//   - url:         URL pública del archivo en Supabase.
//   - poster:      fotograma de portada (public/posters/*.webp) que se
//                  muestra mientras el video no se ha cargado.
//   - orientacion: 'vertical' (9:16, formato reel) u 'horizontal'.
//   - destacado:   true => se muestra en grande como video principal
//                  de la sección (solo debería haber uno).
//
// Para agregar un video nuevo: súbelo al bucket, genera su poster en
// public/posters/ con el mismo nombre y añade un objeto aquí.
// ------------------------------------------------------------------

const BASE_SUPABASE =
  "https://aegysfgfykfkmnphdypb.supabase.co/storage/v1/object/public/alpino-media";

export const listaVideos = [
  // --- Video principal (horizontal) ---
  {
    id: 7,
    titulo: "Senderos y paisajes del Geoparque",
    descripcion:
      "Un recorrido por los bosques nebulosos, cascadas y montañas que rodean El Limo, contado por quienes lo han vivido.",
    etiqueta: "Documental",
    url: `${BASE_SUPABASE}/senderos-paisajes-geoparque.mp4`,
    poster: "/posters/senderos-paisajes-geoparque.webp",
    orientacion: "horizontal",
    destacado: true
  },

  // --- Videos originales (se conservan sus URLs y textos) ---
  {
    id: 1,
    titulo: "Conoce nuestras cabañas",
    descripcion: "Conoce las áreas principales y el entorno del hotel.",
    etiqueta: "Cabañas",
    url: `${BASE_SUPABASE}/Alpinas.mp4`,
    poster: "/posters/Alpinas.webp",
    orientacion: "vertical"
  },
  {
    id: 2,
    titulo: "Amanecer en el bosque",
    descripcion: "Disfruta de la vista panorámica de nuestro bosque.",
    etiqueta: "Bosque",
    url: `${BASE_SUPABASE}/VID_20250404_084259.mp4`,
    poster: "/posters/VID_20250404_084259.webp",
    orientacion: "vertical"
  },
  {
    id: 3,
    titulo: "Tardes en la montaña",
    descripcion: "Lo hermoso de la naturaleza y las tardes en las montañas.",
    etiqueta: "Naturaleza",
    url: `${BASE_SUPABASE}/VID_20260725_185331.mp4`,
    poster: "/posters/VID_20260725_185331.webp",
    orientacion: "vertical"
  },

  // --- Videos nuevos ---
  {
    id: 4,
    titulo: "Caminata en grupo",
    descripcion: "Recorre los senderos bajo la sombra de los árboles junto a tu grupo.",
    etiqueta: "Sendero",
    url: `${BASE_SUPABASE}/caminata-grupo-sendero.mp4`,
    poster: "/posters/caminata-grupo-sendero.webp",
    orientacion: "vertical"
  },
  {
    id: 5,
    titulo: "Rumbo a la cascada",
    descripcion: "El sendero que desciende entre rocas y vegetación hasta la caída de agua.",
    etiqueta: "Cascada",
    url: `${BASE_SUPABASE}/cascada-sendero.mp4`,
    poster: "/posters/cascada-sendero.webp",
    orientacion: "vertical"
  },
  {
    id: 6,
    titulo: "Refrigerio en la cabaña",
    descripcion: "Un antojo casero para recargar energías frente a la cabaña.",
    etiqueta: "Hospitalidad",
    url: `${BASE_SUPABASE}/refrigerio-cabana.mp4`,
    poster: "/posters/refrigerio-cabana.webp",
    orientacion: "vertical"
  }
];
