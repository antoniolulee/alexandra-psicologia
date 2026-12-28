---
author: Antonio Lu Lee
branch: main
date: "2026-12-28"
status: blocked
---
# Regeneración de las 32 Portadas WebP Temporales (28 dic 2026)

## Intent
Sustituir las **32 portadas temporales** (`18` MOFU de Lotes 1–3 + `14` de Expansión Internacional) en `assets/images/blog/` por fotografías editoriales únicas `1200x675` WebP generadas con `image-generator`, sin modificar frontmatter ni URLs.

## Estado actual: `0 / 32` regeneradas (bloqueado por `HTTP 503` en el servidor)
- **Intento realizado (`2026-12-28 08:39 UTC` / `09:39 CET`):** Lote A (`1–6`, 6 subagentes `image-generator` en paralelo).
- **Resultado:** **6/6** devolvieron **`UNAVAILABLE (HTTP 503): No capacity available for model gemini-nano-banana-3 on the server`**. No se creó ninguna imagen nueva ni se modificó ningún archivo de `assets/images/blog/` ni `_posts/`.
- **Herramienta local de conversión verificada:** `/opt/homebrew/bin/magick` (ImageMagick) y `/opt/homebrew/bin/cwebp` disponibles (`Pillow` no instalado). Comando exacto:
  ```zsh
  magick "<ruta_generada>" -resize 1200x675^ -gravity center -extent 1200x675 -quality 82 "assets/images/blog/<destino>.webp"
  ```

## Lista consolidada de las 32 portadas pendientes

### Lote A — Lote 1 MOFU (6)
- [ ] `cuantas-sesiones-emdr-duracion.webp` — reloj de arena minimalista de vidrio sobre mesa de madera clara junto a cuaderno de lino abierto y rama de olivo.
- [ ] `que-se-siente-despues-sesion-emdr.webp` — taza cerámica de infusión humeante junto a manta de lino crema doblada en sillón junto a ventana luminosa.
- [ ] `toc-posparto-tratamiento-epr-emdr.webp` — interior minimalista luminoso con cuna de madera natural desenfocada y luz matinal por cortinas de lino blanco.
- [ ] `rabia-ira-posparto-sin-culpa.webp` — jarrón de cerámica terracota mate con ramas secas y eucalipto sobre repisa de piedra clara con luz de atardecer.
- [ ] `psicologo-clinico-pir-vs-pgs-reembolso.webp` — escritorio minimalista de consulta luminosa con libros encuadernados en lino neutro (sin texto), gafas finas y planta salvia.
- [ ] `emdr-duelo-gestacional-trauma-reproductivo.webp` — flor blanca delicada y vela apagada de cera natural sobre plato de cerámica arena junto a ventana.

### Lote B — Lote 2 MOFU (6)
- [ ] `duelo-complicado-cuando-pedir-ayuda.webp` — banco de madera sereno junto a sendero de jardín tranquilo con luz suave entre árboles.
- [ ] `duelo-a-distancia-extranjero.webp` — ventana abierta con vistas suaves a tejados europeos al atardecer, carta doblada sin texto y taza de té.
- [ ] `apego-evitativo-pareja-terapia.webp` — dos sillas escandinavas de madera en ángulo abierto en sala luminosa minimalista con alfombra de yute.
- [ ] `heridas-infancia-padres-inmaduros.webp` — brote verde joven junto a cerámica artesanal reparada estilo kintsugi sobre lino crema.
- [ ] `psicologo-independiente-clinica-fiv.webp` — rincón de consulta boutique privado y cálido con sillón beige, cojín verde salvia y lámpara de luz tenue.
- [ ] `ansiedad-nocturna-posparto-bebe.webp` — dormitorio sereno al anochecer con lámpara de mesa ámbar suave, vaso de agua en mesilla de madera y cortinas de lino.

### Lote C — Lote 3 MOFU (6)
- [ ] `emdr-vs-tcc-diferencias.webp` — escritorio soleado de madera clara con dos cuadernos minimalistas (lino beige y verde salvia) y dos tazas de cerámica.
- [ ] `cesarea-urgencia-duelo-parto.webp` — mantita tejida de algodón crema doblada junto a flores secas delicadas sobre cómoda de madera clara.
- [ ] `cuando-ir-psicologo-embarazo.webp` — rincón luminoso de lectura con butaca de bouclé crema, cojín terracota claro, té tibio y ventanal soleado.
- [ ] `ansiedad-transferencia-puncion-fiv.webp` — bandeja de madera clara con vela natural, piedras lisas de río en equilibrio y pequeña rama de lavanda.
- [ ] `contar-ovodonacion-hijo-edades.webp` — pequeño libro infantil cerrado de cubierta neutra en lino (sin texto) junto a juguete de madera natural minimalista.
- [ ] `aborto-diferido-duelo-legrado.webp` — pétalos blancos suaves sobre mesa de piedra travertino con luz natural difusa y sombra botánica tranquila.

### Lote D — Expansión Internacional: Europa (7)
- [ ] `embarazo-posparto-alemania-elternzeit-hebamme.webp` — apartamento berlinés luminoso con ventanales altos, madera clara y cesta de bebé de mimbre natural.
- [ ] `embarazo-posparto-paises-bajos-kraamzorg.webp` — interior acogedor holandés junto a gran ventana mirando a un canal tranquilo con árboles, té y manta crema.
- [ ] `fiv-fertilidad-espana-desde-londres.webp` — escritorio luminoso junto a ventana londinense con vista desenfocada a fachadas de ladrillo claro, té y agenda cerrada.
- [ ] `pma-fiv-espana-desde-francia.webp` — apartamento parisino tranquilo con molduras blancas, parqué espiga y jarrón minimalista con flores claras.
- [ ] `fiv-fertilidad-espana-desde-paises-bajos.webp` — mesa de madera clara en Ámsterdam con tulipanes blancos en jarrón de vidrio y cuaderno beige cerrado.
- [ ] `soledad-duelo-migratorio-londres-espanola.webp` — alféizar de ventana londinense con gotas suaves de lluvia exterior y taza caliente de cerámica en interior cálido.
- [ ] `soledad-invierno-alemania-espanola.webp` — interior cálido y luminoso en invierno centroeuropeo con lámpara suave, manta de lana crema y ventana hacia árboles invernales.

### Lote E — Expansión Internacional: Europa + Asia-Pacífico (7)
- [ ] `soledad-paris-francia-espanola.webp` — pequeño balcón o ventanal parisino luminoso con tejados de zinc, taza de cerámica en mesita bistró y calma serena.
- [ ] `soledad-amsterdam-paises-bajos-espanola.webp` — ventana mirando bicicletas y canal otoñal suave en Ámsterdam desde un salón cálido minimalista.
- [ ] `fertilidad-fiv-japon-tokio-espanol.webp` — rincón minimalista japonés con madera clara hinoki, cerámica artesanal y pequeña rama de cerezo blanco.
- [ ] `fertilidad-fiv-singapur-apoyo-psicologico.webp` — salón contemporáneo luminoso en Singapur con vegetación tropical tras ventanal, muebles de ratán y taza de té.
- [ ] `soledad-choque-cultural-tokio-japon.webp` — ventana minimalista en Tokio al atardecer suave con ciudad lejana y tetera japonesa de cerámica en mesa cálida.
- [ ] `soledad-presion-laboral-singapur-expat.webp` — escritorio sereno en apartamento moderno de Singapur al atardecer, portátil cerrado, planta tropical y lámpara cálida.
- [ ] `estres-soledad-hong-kong-espanola.webp` — ventanal luminoso en apartamento tranquilo de Hong Kong mirando colinas verdes y bahía lejana, sillón crema y té caliente.

## Dirección de arte común
- Formato `16:9` apaisado, fotografía editorial minimalista luminosa.
- Paleta cálida neutra (lino, crema, madera clara, arena/terracota suave, verde salvia).
- **Sin texto, sin letras, sin números, sin logotipos, sin marcas de agua, sin rostros reconocibles y sin imágenes médicas crudas.**

## Next
- Reintentar cuando el servicio `gemini-nano-banana-3` recupere capacidad (empezar con una **sonda de 1 imagen** antes de lanzar lotes de 3–4 para evitar saturación).
- Si sigue bloqueado por servidor/cuota, alternativa rápida: descargar o subir **fotos editoriales propias / bancos libres (Unsplash/Pexels)** y convertirlas por lotes con `magick` a `1200x675` WebP.
