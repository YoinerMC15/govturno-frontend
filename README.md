# GovTurno — Prototipo Entrega 2 (Patrón Flux)

Prototipo funcional que evoluciona el diseño de la Entrega 1 (Vue 3 +
Pinia) incorporando explícitamente el patrón **Flux**: toda intención de
usuario se expresa como una acción que pasa por un dispatcher central
antes de tocar el estado.

## Cómo correrlo localmente

```bash
npm install
npm run dev
```

Abre la URL que muestra la terminal (por defecto `http://localhost:5173`).

## Cómo subirlo a un repositorio (para el enlace que pide la rúbrica)

```bash
git init
git add .
git commit -m "Entrega 2: prototipo Flux GovTurno"
git branch -M main
git remote add origin <URL_DE_TU_REPOSITORIO_VACIO_EN_GITHUB>
git push -u origin main
```

Crea antes un repositorio vacío en GitHub/GitLab (público o con acceso
para el tutor) y reemplaza `<URL_DE_TU_REPOSITORIO_VACIO_EN_GITHUB>`.

## Cómo grabar el video de demostración

1. Corre `npm run dev` y abre la app en el navegador.
2. Graba tu pantalla (OBS Studio, Loom, o el grabador nativo de
   Windows/Mac) mostrando el flujo completo: elegir categoría → elegir
   trámite → elegir sede → confirmar turno.
3. Abre la consola del navegador (F12) durante la grabación: cada acción
   despachada se imprime como `[Flux dispatch] TIPO_DE_ACCION`, lo que
   deja visible el flujo unidireccional para quien evalúa.
4. Sube el video a YouTube (no listado) o Google Drive con acceso por
   enlace, y pega ese enlace en el documento junto al del repositorio.

## Estructura relevante para el informe

```
src/
  flux/
    dispatcher.js     # Dispatcher central del patrón Flux
    actionTypes.js     # Catálogo de acciones
  stores/               # "Store" de Flux, implementado con Pinia
    tramites.js
    turnos.js
    ui.js
  services/
    turnosService.js    # Capa de acceso a datos (simula la API REST)
  components/           # "View" de Flux: solo despachan acciones
  views/
  router/
```
