🛒 Aplicación E-commerce en React
📌 Descripción

La Aplicación E-commerce en React es una aplicación web desarrollada con React, React Router y Material UI. Simula una tienda en línea donde los usuarios pueden explorar productos, buscarlos y gestionar sus productos favoritos.

El proyecto utiliza una arquitectura modular basada en features, lo que permite que el código sea más organizado, escalable y fácil de mantener.

🚀 Características
🛍️ Gestión de productos

Permite visualizar una lista de productos con información como:

Nombre
Precio
Imagen
Descripción
⭐ Sistema de favoritos

Los usuarios pueden:

Agregar productos a favoritos
Eliminar productos de favoritos
Ver su lista de productos favoritos
🔍 Barra de búsqueda

Permite buscar productos por nombre para encontrarlos de forma rápida.

🔐 Autenticación de usuario

Incluye una página de login para la autenticación de usuarios.

📱 Diseño responsive

La interfaz está desarrollada con Material UI, lo que permite que la aplicación se adapte a diferentes tamaños de pantalla.

🛠️ Tecnologías utilizadas
🎨 Frontend
React
React Router DOM
Material UI
⚙️ Gestión de estado
React Hooks
Context API
💾 Persistencia de datos
Local Storage
🧰 Herramientas de desarrollo
Vite
📦 Instalación

Sigue estos pasos para ejecutar el proyecto en tu computador:

# 1️⃣ Clonar el repositorio
git clone https://github.com/tu-repositorio/react-ecommerce.git

# 2️⃣ Entrar al proyecto
cd react-ecommerce

# 3️⃣ Instalar dependencias
npm install

# 4️⃣ Ejecutar el servidor
npm run dev

Luego abre en tu navegador:
👉 http://localhost:5173

💻 Uso de la aplicación

Una vez ejecutado el proyecto podrás:

Ver la lista de productos disponibles
Buscar productos usando la barra de búsqueda
Agregar o eliminar productos de favoritos
Iniciar sesión desde la página de login
📂 Estructura del proyecto
myReact/
│
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│
│   ├── features/
│   │   ├── articles/
│   │   │   ├── components/
│   │   │   │   ├── Articles.jsx
│   │   │   │   ├── Favorites.jsx
│   │   │   │   ├── Offers.jsx
│   │   │   ├── hooks/
│   │   │   │   ├── useState.jsx
│   │   │   │   ├── auth/
│   │   │   ├── pages/
│   │   │       ├── Login.jsx
│
│   ├── layout/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Content.jsx
│
│   ├── shared/
│   │
│   ├── App.css
│   ├── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
✔ Organización explicada
features/: contiene las funcionalidades principales organizadas por módulos
components/: componentes específicos de cada feature
hooks/: lógica reutilizable (custom hooks y autenticación)
pages/: vistas principales
layout/: estructura global de la aplicación (header, footer, contenido)
shared/: recursos compartidos entre módulos
App.jsx: configuración de rutas
main.jsx: punto de entrada
📸 Capturas de pantalla

Aquí puedes agregar imágenes de tu aplicación, por ejemplo:

Página principal
Lista de productos
Página de favoritos
Página de inicio de sesión
🤝 Contribuciones

¡Las contribuciones son bienvenidas!

Si deseas mejorar este proyecto:

Haz un fork del repositorio
Crea una nueva rama
Realiza tus cambios
Envía un Pull Request
📝 Licencia

Este proyecto está bajo la licencia MIT.

📬 Contacto

Si tienes dudas o sugerencias:

📧 Correo: cacjx84@gmail.com

💖 Agradecimientos

Gracias por revisar este proyecto desarrollado como práctica de desarrollo frontend con:

React
Vite
Material UI
👩‍💻 Autor

Ana María Mesa Echeverry
Proyecto académico de desarrollo frontend – 2026
