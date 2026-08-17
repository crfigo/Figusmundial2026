# Álbum Panini Mundial 2026

Rastreador de figuritas con base de datos en la nube. Los datos se guardan en PostgreSQL y son accesibles desde cualquier browser o dispositivo.

## Deploy en Railway

### 1. Crear repositorio en GitHub

Subí estos archivos a un repo de GitHub (público o privado).

### 2. Crear proyecto en Railway

1. Entrá a [railway.app](https://railway.app) y logueate con GitHub
2. Click en **New Project** → **Deploy from GitHub repo**
3. Seleccioná tu repositorio
4. Railway va a detectar que es Node.js y va a deployar automáticamente

### 3. Agregar base de datos PostgreSQL

1. En tu proyecto de Railway, click en **+ New** → **Database** → **Add PostgreSQL**
2. Railway crea la base de datos y configura `DATABASE_URL` automáticamente
3. El servidor se va a reiniciar y conectar solo

### 4. Acceder a la app

Railway te va a dar una URL del tipo `https://tu-proyecto.up.railway.app`. Esa URL funciona desde cualquier browser o dispositivo y los datos son siempre los mismos.

## Estructura

```
/
  server.js        — servidor Express + conexión PostgreSQL
  package.json     — dependencias
  public/
    index.html     — frontend
  README.md
```

## Variables de entorno

Railway configura `DATABASE_URL` automáticamente al agregar PostgreSQL. No necesitás configurar nada más.

## Desarrollo local

```bash
npm install
DATABASE_URL=postgresql://usuario:password@localhost:5432/album node server.js
```
