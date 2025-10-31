# 🧩 Gestor de Comunidades

## Proyecto
**Nombre:** Gestor de Comunidades  
**Tecnologías:** React + Vite + TypeScript + TailwindCSS  
**Año:** 2025  
**Autor:** Pedro Elías

---

## 🧠 Descripción general
El **Gestor de Comunidades** es una aplicación desarrollada con **React + Vite** cuyo objetivo es **administrar y visualizar comunidades de Kick y Discord**.  
Permite mostrar una lista de servidores con información básica (nombre, tipo, miembros y enlace), así como opciones de configuración, login simulado y panel de administración.

El proyecto funciona **completamente en local**, con datos **mockeados**, por lo que no requiere base de datos.  
Está preparado para funcionar directamente desde el navegador o desde Vercel.

---

## 🎯 Objetivos
- Simular un sistema de gestión de comunidades (Kick / Discord).
- Practicar la creación de componentes reutilizables en React.
- Implementar navegación básica, renderizado condicional y uso de datos locales.
- Demostrar conocimientos de Vite, Tailwind y JSX.
- Desplegar correctamente en **Vercel** sin errores.

---

## 🧱 Estructura del proyecto

```
Gestor de comunidad Kick Discord/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── CommunityList.tsx
│   │   ├── CommunityCard.tsx
│   │   ├── Container.tsx
│   │   └── AdminPanel.tsx
│   ├── pages/
│   │   ├── Login.tsx
│   │   └── Configuracion.tsx
│   ├── data/
│   │   └── mockCommunities.ts
│   └── styles/
│       └── global.css
```

---

## ⚙️ Funcionalidades principales

### 🔹 Inicio de sesión
- Login simulado con correo y contraseña.
- Opción de ingresar con cuenta de **Discord** o **Kick** (simulada).
- Botón “**Iniciar como Staff**” que habilita el panel de administración.

### 🔹 Panel de administración
- Solo accesible por usuarios con rol **Admin o Staff**.
- Permite:
  - Ver usuarios (mockeados).
  - Asignar roles.
  - Crear, editar y eliminar comunidades.
  - Seleccionar plataforma, descripción y enlace.

### 🔹 Listado de comunidades
- Muestra comunidades desde `mockCommunities`.
- Cada card incluye nombre, tipo, miembros y link.
- Al hacer clic, muestra detalle ampliado.

### 🔹 Configuración
- Secciones: Notificaciones, Privacidad, Cuenta.
- Permite editar perfil, cambiar contraseña y cerrar sesión.

### 🔹 Diseño
- Tema oscuro.
- Colores:
  - Verde / Negro → Kick.
  - Violeta / Gris → Discord.
- Bordes redondeados y sombras suaves.

---

## 💾 Simulación de datos

```ts
export const mockCommunities = [
  {
    id: 1,
    name: "Kick Creators",
    type: "Kick",
    members: 1200,
    link: "https://kick.com/kickcreators",
    description: "Comunidad oficial de streamers en Kick.",
  },
  {
    id: 2,
    name: "Discord Gamers",
    type: "Discord",
    members: 980,
    link: "https://discord.gg/gamers",
    description: "Grupo dedicado a gamers y streamers en Discord.",
  },
];
```

---

## 🧩 Tecnologías utilizadas
- ⚛️ React 18
- ⚡ Vite
- 💨 TailwindCSS
- 🔠 TypeScript
- 🌐 Vercel (despliegue)

---

## 🧭 Comandos de instalación y ejecución

### 1️⃣ Instalar dependencias
```bash
npm install
```

### 2️⃣ Iniciar servidor local
```bash
npm run dev
```
Abrir: [http://localhost:5173](http://localhost:5173)

### 3️⃣ Compilar para producción
```bash
npm run build
```

---

## ☁️ Despliegue en Vercel
1. Crear cuenta en [vercel.com](https://vercel.com).
2. Subir el repositorio desde GitHub.
3. Vercel detecta el proyecto automáticamente.
4. Presionar **Deploy** y esperar el enlace.

---

## 👨‍💻 Créditos
Desarrollado por **Pedro Elías** como trabajo final de React + Vite.  
Todos los datos y funciones están simulados con fines educativos.

> © 2025 Gestor de Comunidades
