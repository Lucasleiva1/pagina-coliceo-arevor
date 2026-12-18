/* =====================================================================
   AREVOR — CONTENIDO DE LA WEB
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitás editar para cambiar:
     · los textos          · las imágenes (capas, galería)
     · el tráiler          · el enlace de descarga de la demo
     · las redes sociales

   Reglas simples:
     · Todo va entre comillas "así".
     · Si dejás un valor vacío ("") esa parte se oculta o queda como
       "pendiente"; la web nunca inventa enlaces ni datos.
   ===================================================================== */

window.AREVOR = {

  /* ---------- MARCA ------------------------------------------------- */
  marca: "AREVOR",
  lema: "GLORIA · COMBATE · LEYENDA",          // frase chica del pie de página

  /* ---------- PORTADA ----------------------------------------------- */
  portada: {
    frase: "LUCHA. SOBREVIVE. CONQUISTA.",
    botonTrailer: "VER TRÁILER",                // se oculta solo si no hay tráiler
    botonDemo: "DESCARGAR DEMO"
  },

  /* ---------- EL JUEGO ---------------------------------------------- */
  juego: {
    titulo: "¿QUÉ ES AREVOR?",
    texto: "AREVOR es un juego de acción y combate de gladiadores en el Coliseo. " +
           "Te enfrentás a campeones, ganás a la multitud y luchás por conquistar " +
           "la gloria en la arena."
  },

  /* ---------- CARACTERÍSTICAS (solo 4) ------------------------------ */
  /* icono puede ser: combate | jefes | arenas | popularidad             */
  caracteristicas: [
    { icono: "combate",     titulo: "COMBATE",             texto: "Enfrentamientos cuerpo a cuerpo." },
    { icono: "jefes",       titulo: "JEFES Y CAMPEONES",   texto: "Enemigos especiales y combates importantes." },
    { icono: "arenas",      titulo: "ARENAS",              texto: "Escenarios de combate con identidad propia." },
    { icono: "popularidad", titulo: "POPULARIDAD",         texto: "El público reacciona al desempeño del gladiador." }
  ],
  caracteristicasNota: "Características del proyecto. No todas están disponibles todavía en la demo descargable.",

  /* ---------- GALERÍA (entre 3 y 6 capturas reales) ------------------ */
  /* Copiá tus capturas a la carpeta assets/galeria/ con estos nombres,
     o cambiá la ruta. Si el archivo no existe se muestra un espacio
     marcado para reemplazar. Para agregar otra, copiá una línea.        */
  galeria: [
    { src: "assets/galeria/captura-1.jpg", alt: "Gladiador frente a un enemigo con martillo en la arena" },
    { src: "assets/galeria/captura-2.jpg", alt: "Gladiador esquivando un golpe que levanta polvo y escombros" },
    { src: "assets/galeria/captura-3.jpg", alt: "Gladiador con espada en llamas frente a su rival" },
    { src: "assets/galeria/captura-4.jpg", alt: "Combate cuerpo a cuerpo con espada en llamas" }
  ],

  /* ---------- GAMEPLAY (video debajo de las capturas) ----------------- */
  /* Video real del juego. Vacío ("") = el bloque se oculta.              */
  gameplay: {
    titulo: "GAMEPLAY",
    archivo: "assets/video/gameplay.mp4",
    imagenPrevia: "assets/video/gameplay-portada.jpg"
  },

  /* ---------- TRÁILER ------------------------------------------------ */
  /* Pegá acá el enlace de YouTube o Vimeo, o la ruta a un .mp4.
     Ejemplos:  "https://www.youtube.com/watch?v=XXXXXXXXXXX"
                "assets/trailer.mp4"
     Vacío ("") = la sección, el botón de la portada y el menú se ocultan. */
  trailer: {
    url: "",
    imagenPrevia: ""        // opcional: imagen que se ve antes de darle play
  },

  /* ---------- DESCARGAR DEMO ----------------------------------------- */
  demo: {
    titulo: "JUGÁ LA DEMO DE AREVOR",
    texto: "Descargá la demo y viví la experiencia del Coliseo.",
    enlace: "https://drive.google.com/uc?export=download&id=1vH3pU57Pv4lGUfNV9f3PT1k2jVaC-Fkk",  // ← acá va el enlace o la ruta del archivo de la demo
                            //   ejemplo: "descargas/AREVOR-Demo.zip"
    plataforma: "PC",       // vacío ("") para ocultarlo
    version: "1.0.0",       // ejemplo: "0.1" — vacío = no se muestra
    requisitos: ""          // ejemplo: "Windows 10/11 · 8 GB RAM · ..." — vacío = no se muestra
  },

  /* ---------- REDES SOCIALES (solo aparecen las que tengan enlace) --- */
  redes: {
    youtube: "",
    discord: "",
    steam: "",
    instagram: "",
    x: ""
  },

  /* ---------- CAPAS PNG SIN FONDO ------------------------------------ */
  /* Cada capa tiene la imagen REAL y una PROVISIONAL (dibujo temporal).
     Cuando guardes tu PNG con el nombre indicado en assets/capas/, la web
     lo usa sola. Si el archivo no existe, se ve la provisional.          */
  capas: {
    fondo:              { real: "assets/capas/fondo-coliseo.jpg",        provisional: "assets/capas/provisional/fondo-coliseo.svg" },
    gladiadorIzquierda: { real: "assets/capas/gladiador-izquierda.webp",  provisional: "assets/capas/provisional/gladiador-izquierda.svg" },
    gladiadorDerecha:   { real: "assets/capas/gladiador-derecha.webp",    provisional: "assets/capas/provisional/gladiador-derecha.svg" },
    estandarte:         { real: "assets/capas/estandarte.webp",           provisional: "assets/capas/provisional/estandarte.svg" },
    laureles:           { real: "assets/capas/laureles.webp",             provisional: "assets/capas/provisional/laureles.svg" },
    gladiadorCasco:     { real: "assets/capas/gladiador-casco.webp",      provisional: "assets/capas/provisional/gladiador-casco.svg" },
    gladiadora:         { real: "assets/capas/gladiadora.webp",           provisional: "assets/capas/provisional/gladiador-casco.svg" }
  }
};
