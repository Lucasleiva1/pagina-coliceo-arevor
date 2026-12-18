# AREVOR — Web de presentación

Landing de una sola página: Inicio · El juego · Características · Galería · Tráiler · Descargar demo.
HTML + CSS + JavaScript puro (sin librerías, sin instalar nada).

## Cómo verla

Abrí `index.html` con doble clic. Si querés verla como en internet (recomendado):

```powershell
python -m http.server 5173 --bind 127.0.0.1
```

y entrá a http://localhost:5173

---

## Qué archivo tocar para cada cosa

| Quiero cambiar…                        | Archivo                                         |
|----------------------------------------|-------------------------------------------------|
| Textos, frase, características         | `js/contenido.js`                               |
| **Enlace de descarga** de la demo      | `js/contenido.js` → `demo.enlace`               |
| Plataforma, versión, requisitos        | `js/contenido.js` → `demo.plataforma / version / requisitos` |
| **Tráiler** (YouTube, Vimeo o .mp4)    | `js/contenido.js` → `trailer.url`               |
| Redes sociales                         | `js/contenido.js` → `redes`                     |
| Capas PNG de la portada                | carpeta `assets/capas/` (nombres abajo)         |
| Capturas de la galería                 | carpeta `assets/galeria/` (`captura-1.jpg` …)   |
| Colores y tipografías                  | `css/estilos.css` (bloque `:root` al principio) |

**Si dejás un dato vacío (`""`) esa parte se oculta o queda como "pendiente". La web nunca inventa enlaces.**
Hoy: sin tráiler → se ocultan la sección, el botón "VER TRÁILER" y el ítem del menú. Sin enlace de demo → el botón queda apagado con un aviso.

---

## El efecto de capas superpuestas

La portada apila capas con transparencia, de atrás hacia adelante:

```
 1  fondo-coliseo.jpg        (fondo, sin transparencia)
 2  estandarte.png           (a los dos costados)
 3  gladiador-derecha.png    ← detrás del título
 4  laureles.png + AREVOR    (el título es texto, no imagen)
 5  gladiador-izquierda.png  ← DELANTE del título (le tapa la "A")
 6  polvo / humo             (se genera con CSS)
 7  botones
```

Cada capa se mueve distinto con el mouse y al hacer scroll (parallax) → sensación de profundidad.
Más abajo, `gladiador-casco.webp` y `gladiadora.webp` sobresalen de sus secciones con el mismo recurso.

**Las capas reales ya están generadas con Flow** (fondo + 6 recortes sin fondo) y puestas en `assets/capas/`.
La web las usa en formato **WebP con transparencia** (pesan ~110–180 KB cada una; el PNG pesaría 1 MB).
Los **PNG sin fondo originales** (por si querés retocarlos en Photoshop) están en `assets/capas/png-sin-fondo/`.
Si borrás un archivo, la web vuelve sola al dibujo provisional de `assets/capas/provisional/`.

### Lista de capas

| Archivo (en `assets/capas/`)  | Formato | Tamaño sugerido | Qué es |
|-------------------------------|---------|-----------------|--------|
| `fondo-coliseo.jpg`           | JPG     | 1344 × 756 (1K de Flow) | Interior del Coliseo al atardecer, **sin personajes**. |
| `gladiador-izquierda.webp`     | PNG transp. | ~1400 × 1800 | Gladiador con espada y escudo, cuerpo entero o hasta las rodillas, mirando a la derecha. |
| `gladiador-derecha.webp`       | PNG transp. | ~1400 × 1800 | Campeón grande con martillo, mirando a la izquierda. |
| `estandarte.webp`              | PNG transp. | ~400 × 1200  | Estandarte rojo colgando con laurel dorado (la web lo usa dos veces, a izquierda y derecha). |
| `laureles.webp`                | PNG transp. | ~1200 × 900  | Corona de laureles dorada abierta arriba. |
| `gladiador-casco.webp`         | PNG transp. | ~1000 × 1100 | Busto con casco (sección "¿Qué es AREVOR?"). |
| `gladiadora.webp`              | PNG transp. | ~1000 × 1100 | Busto de otro personaje (sección de descarga). |

Si usás otro nombre o `.webp`, cambialo en `js/contenido.js` → `capas`.

### Importante sobre las imágenes

- Las de la **galería** tienen que ser **capturas reales del juego** (no arte generado). Los espacios vacíos están marcados.
- Las capas de personajes sí pueden ser arte de Flow, porque son ilustración de portada.
- Para que sea fácil recortarlos, pedile a Flow **un personaje solo, fondo liso de un solo color** (gris medio o verde).
- Dejá cada personaje con **aire alrededor** (que no toque los bordes del lienzo) salvo por abajo, que puede quedar cortado.
- Mantené la **misma dirección de luz** en todos (luz cálida desde atrás/arriba, borde dorado), así encajan con el fondo.

## Prompts sugeridos para Flow (en español)

**Fondo**
> Interior del Coliseo romano al atardecer, grada llena de público desde el centro de la arena, cielo anaranjado con nubes, polvo en el aire, estilo videojuego cinematográfico realista, sin personajes en la arena, horizontal 16:9, mucha profundidad.

**Gladiador izquierda**
> Gladiador romano en postura de ataque, casco con cresta roja, armadura de cuero y metal gastada, espada en la mano derecha extendida hacia adelante, escudo redondo en el brazo izquierdo, cuerpo entero, mirando hacia la derecha, luz cálida de atardecer con borde dorado, estilo videojuego realista, fondo gris liso uniforme, sin sombra en el suelo.

**Gladiador derecha**
> Campeón gladiador enorme y musculoso con casco de cresta, sosteniendo un martillo de guerra apoyado en el hombro, torso con correas de cuero y hombrera metálica, falda roja, cuerpo entero, mirando hacia la izquierda, luz cálida de atardecer, estilo videojuego realista, fondo gris liso uniforme.

**Estandarte**
> Estandarte romano rojo oscuro colgando de una barra, con una corona de laureles dorada bordada, tela con pliegues, borde dorado, vista frontal, fondo gris liso.

**Laureles**
> Corona de laureles dorada antigua, abierta en la parte superior, metal envejecido con brillo, vista frontal, fondo negro liso.

**Busto con casco / gladiadora**
> Retrato de busto de un gladiador romano con casco cerrado y hombreras, mirando levemente hacia la derecha, luz cálida lateral, estilo videojuego realista, fondo gris liso.

## Cómo sacarles el fondo en Photoshop

1. Abrí la imagen. Menú **Seleccionar → Sujeto** (o la herramienta *Selección de objetos*).
2. Retocá el borde con **Seleccionar y aplicar máscara** (suavizar 1, desvanecer 0.5 px, "descontaminar colores").
3. **Capa → Máscara de capa → Mostrar selección.**
4. Recortá el lienzo al personaje (**Imagen → Recortar → Píxeles transparentes**).
5. **Archivo → Exportar → Exportar como… → PNG**, con transparencia, ancho máximo ~1400 px.
   Para que pese menos: exportá a **WebP** (calidad 85) y cambiá la extensión en `js/contenido.js`.

---

## Estructura

```
index.html            ← estructura de la página
css/estilos.css       ← diseño (colores, tamaños, celular)
js/contenido.js       ← TEXTOS, ENLACES E IMÁGENES (lo único que editás)
js/app.js             ← funcionamiento (menú, galería, tráiler, parallax)
assets/capas/         ← tus PNG de la portada
assets/capas/provisional/  ← dibujos temporales (se pueden borrar cuando estén los reales)
assets/galeria/       ← capturas del juego
```

Tipografías: Cinzel (logo y títulos) y Barlow (textos), cargadas desde Google Fonts.
