<div align="center">

# Land Bienes Raíces

**ES:** Aplicación web full stack para gestión y publicación de propiedades inmobiliarias y servicios adicionales.<br />
**EN:** Full-stack real estate management and property listing web application.

<p>
  <img src="https://img.shields.io/badge/Next.js_15-React_19-00f0ff?style=for-the-badge&logo=nextdotjs&logoColor=00f0ff&labelColor=0a0a0f" alt="Next.js 15 & React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Full_Stack-00f0ff?style=for-the-badge&logo=typescript&logoColor=00f0ff&labelColor=0a0a0f" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Prisma_7-PostgreSQL-a855f7?style=for-the-badge&logo=prisma&logoColor=a855f7&labelColor=0a0a0f" alt="Prisma 7 & PostgreSQL" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-UI-00ff88?style=for-the-badge&logo=tailwindcss&logoColor=00ff88&labelColor=0a0a0f" alt="Tailwind CSS 4" />
</p>

</div>

---

## `// overview · descripción`

- **ES:** Plataforma inmobiliaria desarrollada con Next.js 15 y Prisma para administrar listados de propiedades (`Propiedad`) — con tipo de operación, precio y moneda, superficie, ambientes, servicios (agua, luz, gas, internet, cloacas, pavimento) y galería de fotos — además de publicaciones de servicios adicionales (`Adicional`) y autenticación con NextAuth.
- **EN:** Real estate web app built with Next.js 15 and Prisma to manage property listings (`Propiedad`) — including operation type, price/currency, area, rooms, utility flags, and photo uploads — plus additional listings (`Adicional`) and authentication with NextAuth.

## `// tech stack`

- **Frontend:** Next.js 15 (Turbopack), React 19, TypeScript, Tailwind CSS 4, Lucide React
- **Backend & Data:** Next.js API Routes (`/api/propiedades`, `/api/adicionales`, `/api/upload`), Prisma ORM 7, PostgreSQL
- **Auth:** NextAuth.js v5 (`bcryptjs`)

## `// quick start · instalación`

```bash
# 1. Clone and install dependencies
git clone https://github.com/jzepol/Landbienesraices.git
cd Landbienesraices
npm install

# 2. Configure DATABASE_URL and auth variables in .env

# 3. Generate Prisma client, run migrations & seed
npm run db:generate
npm run db:migrate
npm run db:seed

# 4. Run development server (port 4054)
npm run dev
```

---

<div align="center">
  <sub>Built by <a href="https://jzepoldev.com">Juan Manuel López Garcias</a> · <a href="https://jzepoldev.com">jzepoldev.com</a></sub>
</div>
