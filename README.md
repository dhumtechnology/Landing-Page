# Landing Page — DHUM

Landing sencilla para presentar DHUM, sus servicios y un formulario de contacto.

## Estructura

```
Landing-Page/
├── index.html                # Secciones de la landing
├── package.json
├── vite.config.js
├── eslint.config.js
├── .prettierrc
├── .env.example              # Nombres de variables, sin valores reales
├── .gitignore
├── .dockerignore
├── Dockerfile                # Desarrollo (Vite) y producción (nginx)
├── docker-compose.yml
├── nginx.conf                # Sirve el build estático en producción
├── README.md
│
├── functions/
│   └── api/
│       └── contact.js        # Backend del formulario (Cloudflare Pages)
│
├── public/                   # Se copia tal cual al publicar
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   └── og-image.png
│
├── src/
│   ├── main.js               # Punto de entrada
│   ├── styles/
│   │   ├── main.css          # Solo @import
│   │   ├── tokens.css        # Colores, fuentes, espaciado
│   │   ├── base.css          # Reset y tipografía
│   │   ├── layout.css        # Contenedor y breakpoints
│   │   ├── components/       # button, card, form
│   │   └── sections/         # header, hero, services, contact, footer, legal
│   ├── data/                 # Contenido editable
│   │   ├── site.js           # Correo, WhatsApp, redes
│   │   └── services.js
│   ├── components/
│   │   └── serviceCard.js
│   ├── features/
│   │   ├── mobileMenu.js
│   │   └── contactForm.js
│   └── assets/
│       ├── logo/
│       └── images/
│
└── docs/                     # Requisitos, guía de marca, checklist de QA
```

## Arranque

```bash
npm install
npm run dev
```

Copia `.env.example` a `.env` si necesitas configurar el endpoint del formulario.

En local, Vite atiende `POST /api/contact`. En producción, Cloudflare Pages usa `functions/api/contact.js`.

## Docker

Requiere Docker Desktop (o Docker Engine + Compose).

Desarrollo, con recarga en caliente en [http://localhost:5173](http://localhost:5173):

```bash
docker compose up --build
```

Producción, sirviendo el build estático en [http://localhost:8080](http://localhost:8080):

```bash
docker compose --profile prod up --build prod
```

Para detener los contenedores:

```bash
docker compose down
docker compose --profile prod down
```

El servicio de producción publica solo archivos estáticos. El formulario de contacto en despliegue real sigue usando `functions/api/contact.js` en Cloudflare Pages.

## Scripts

- `npm run dev` — servidor local
- `npm run build` — genera `dist/`
- `npm run preview` — previsualiza el build
- `npm run lint` — revisa el JavaScript
- `npm run format` — formatea el código
- `docker compose up --build` — desarrollo en contenedor
- `docker compose --profile prod up --build prod` — build de producción en contenedor
