---
author: Antonio Lu Lee
branch: main
date: "2026-12-22"
status: done
---
# Reorganización de la memoria del proyecto

## Intent

Facilitar la consulta del estado SEO y conservar la trazabilidad de decisiones y trabajos.

## Scope

Wiki de proyecto, duplicados y respaldos de rsc, y auditoría temporal de raíz. Se incorporan los cambios previos sobre Suiza.

## Checklist

- [x] Retirar los respaldos de rsc y la auditoría temporal de raíz.
- [x] Completar la purga de duplicados. Retirados los 33 enlaces restantes en `.codex/rsc`.
- [x] Fechar, indexar y normalizar los FTD con evidencia de cierre.
- [x] Reorganizar decisiones, perfil, auditorías y autoridad externa.
- [x] Obtener revisión independiente de las afirmaciones del perfil.
- [x] Verificar rutas, cobertura del índice, compilación y alcance del diff.

## Evidence

- El estado inicial mostraba seis archivos modificados o nuevos en `02-DOCS`. El usuario confirmó que la otra sesión había terminado.

- `rsc repair` se ejecutó con el CLI 4.1.2 del catálogo declarado y respondió que el entorno estaba sano. La limpieza directa retiró 160 entradas duplicadas con equivalente, 11 respaldos y la auditoría temporal de raíz. El entorno bloqueó los 33 borrados restantes en `.codex/rsc`.
- El índice contiene 34 FTD con fecha en el nombre y en el encabezado. Pasaron a `done` cinco FTD cuya implementación figura en Git. Se archivaron dos cortes de Search Console cuyo seguimiento continúa desde el estado SEO. El trabajo de Suiza sigue activo hasta publicar.
- El subagente deontológico aprobó la ficha clínica tras acotar la disponibilidad por ubicación y referenciar la colegiación y la estrategia de Suiza.
- La comprobación de rutas encontró 60 Markdown indexados y cero enlaces internos rotos. Validó 126 enlaces internos y 181 referencias a rutas de la wiki.
- `bundle exec jekyll build` compiló en producción con Ruby 3.2.2 y código 0. `git diff --check` pasó y la comparación de Git verificó que los nueve archivos de la sesión anterior fuera de la wiki conservan su contenido.

- El usuario retiró los 33 enlaces duplicados de `.codex/rsc` desde Terminal. La comprobación posterior encontró 0 duplicados y 33 enlaces originales operativos.

## Next

Reorganización completada y verificada el 2026-12-22.
