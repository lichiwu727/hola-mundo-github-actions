# Hola Mundo en Node.js – Despliegue automático con GitHub Actions

Aplicación web **"Hola Mundo"** en **Node.js** (sin frameworks) que se publica de forma automática
con **GitHub Actions**, **Docker Hub** y **Render**.

## ¿Qué hace el pipeline?

Cada `push` a `main` ejecuta el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. **Pruebas unitarias** – instala dependencias y ejecuta `npm test` (runner nativo `node:test`).
2. **Crear y subir imagen** – inicia sesión en Docker Hub con un *access token* (API key),
   construye la imagen y la sube con las etiquetas `latest` y el SHA del commit.
3. **Desplegar en Render** – llama a la **API de Render** con una *API key* para desplegar
   en producción la imagen recién publicada.

## Secrets del repositorio

| Secret | Uso |
|---|---|
| `DOCKERHUB_USERNAME` | Usuario de Docker Hub |
| `DOCKERHUB_TOKEN` | Access token (API key) de Docker Hub |
| `RENDER_API_KEY` | API key de Render |
| `RENDER_SERVICE_ID` | ID del servicio web en Render |

## Ejecutar localmente

```bash
npm install
npm test
npm start          # http://localhost:3000
```

Con Docker:

```bash
docker build -t hola-mundo-node .
docker run -p 3000:3000 hola-mundo-node
```
