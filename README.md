# 🎭 MemeAI Studio — Creador de Memes con IA Gemini Vision

![MemeAI Studio Banner](https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&h=400&q=80)

**MemeAI Studio** es una aplicación web full-stack de última generación para crear, editar y personalizar memes virales impulsados por Inteligencia Artificial (**Google Gemini Vision**). Diseñada con arquitectura **100% privada en el navegador**, el usuario puede crear memes de alta calidad sin necesidad de registro, base de datos externa ni cuentas.

---

## 🚀 Tecnologías y Lenguajes Utilizados

[![React](https://img.shields.io/badge/React-v19.0.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-v5.8.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-v6.2.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.1.14-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-v4.21.2-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Google Gemini AI](https://img.shields.io/badge/Google_Gemini-v2.4.0-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Motion](https://img.shields.io/badge/Motion-v12.23-FF4081?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-v22.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

---

## ✨ Características Principales

1. **🤖 Subtítulo Mágico con IA Gemini Vision**: Analiza visualmente el contexto de cualquier foto o imagen subida y genera automáticamente 3 sugerencias humorísticas originales.
2. **🎨 Editor Visual Pro**: Trazo dinámico de texto, tipografías personalizadas, colores, stickers/emojis interactivos, rotación, espejado y filtros de imagen (Grayscale, Sepia, Vintage, Invert, Blur).
3. **🔒 100% Privado en LocalStorage**: Ninguna foto o meme generado se sube a bases de datos. Todo el renderizado de canvas y el almacenamiento se guarda exclusivamente en el dispositivo del cliente.
4. **⚡ Sistema de 11 Créditos Gratis Diarios**: Cada usuario recibe **11 créditos diarios** de IA. Los créditos se reinician automáticamente cada 24 horas a medianoche.
5. **📺 Monetización integrada con Google AdSense**: Banners publicitarios optimizados y simulación de anuncios con recompensa (*Rewarded Ads*) para ganar +2 créditos IA adicionales.
6. **🌐 SEO y Landing Page de Alto Rendimiento**: Incluye Meta Tags OpenGraph, Schema JSON-LD para motores de búsqueda, Landing Page responsiva y soporte multilingüe (**Español**, **Inglés**, **Japonés**).

---

## 📁 Estructura Escalable del Proyecto

```
memeai-studio/
├── .env.example              # Declaración segura de variables de entorno
├── .gitignore                # Archivos excluidos del control de versiones
├── index.html                # Plantilla principal HTML con Meta Tags SEO y AdSense
├── metadata.json             # Configuración del servidor y permisos de la app
├── package.json              # Dependencias del proyecto (React 19, Vite, Gemini, etc.)
├── server.ts                 # Backend Express proxy seguro para el API de Gemini
├── tsconfig.json             # Configuración de TypeScript 5.8
├── vite.config.ts            # Configuración de Vite con Tailwind CSS v4
└── src/
    ├── main.tsx              # Punto de entrada de la aplicación React
    ├── App.tsx               # Contenedor principal y gestor de estado global
    ├── index.css             # Estilos globales y utilidades de Tailwind CSS
    ├── i18n.ts               # Diccionario de traducciones (ES, EN, JA)
    ├── types.ts              # Interfaces y tipos globales en TypeScript
    ├── components/           # Módulos de componentes reutilizables
    │   ├── AdBanner.tsx           # Componente de publicidad Google AdSense
    │   ├── AIGeneratorModal.tsx   # Modal de generación de fondos con IA
    │   ├── LandingPage.tsx        # Landing Page optimizada para conversión y SEO
    │   ├── MagicCaptionModal.tsx  # Modal interactivo de Subtítulos con IA
    │   ├── MemeEditor.tsx         # Estudio de edición de canvas interactivo
    │   ├── MemeGallery.tsx        # Galería de memes guardados localmente
    │   ├── Navbar.tsx             # Barra de navegación responsiva con contador de créditos
    │   ├── OutOfCreditsModal.tsx  # Modal de límite diario alcanzado (+Anuncio Recompensa)
    │   ├── StickerPicker.tsx      # Selector de stickers y emojis para memes
    │   └── TemplatePicker.tsx     # Galería de plantillas populares
    ├── data/
    │   └── templates.ts      # Colección de plantillas de memes virales
    └── utils/
        ├── canvas.ts         # Generador de alta resolución de Canvas HTML5
        └── credits.ts        # Lógica de persistencia y consumo de créditos en LocalStorage
```

---

## 🔐 Configuración de Variables de Entorno

Para ejecutar la aplicación localmente o desplegarla, crea un archivo `.env` basado en `.env.example`:

```env
# Puerto del Servidor
PORT=3000
NODE_ENV=development

# Clave Secreta de Gemini AI (Servidor de backend únicamente, nunca expuesta al navegador)
GEMINI_API_KEY=tu_clave_gemini_aqui

# URL Base Pública
APP_URL=http://localhost:3000

# ID de Cliente de Google AdSense (Opcional para cliente)
VITE_ADSENSE_CLIENT_ID=ca-pub-0000000000000000
```

---

## 🛠️ Instalación y Ejecución

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en `http://localhost:3000`.

3. **Verificar tipado de TypeScript**:
   ```bash
   npm run lint
   ```

4. **Compilar para producción**:
   ```bash
   npm run build
   ```

5. **Iniciar en producción**:
   ```bash
   npm run start
   ```

---

## 🛡️ Licencia y Privacidad

- **Privacidad**: Esta aplicación no recopila, procesa ni almacena ningún tipo de información personal, cookies de rastreo o archivos multimedia en servidores externos.
- **Licencia**: MIT License. Creado para la generación libre de contenido y entretenimiento digital.
