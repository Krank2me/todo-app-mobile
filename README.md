# TODO Mobile App

Una aplicación móvil moderna de gestión de tareas construida con Ionic, Angular y Tailwind CSS.

## 🚀 Características

- ✅ CRUD completo de tareas
- 🎨 UI moderna con Tailwind CSS
- 📱 Diseño responsive y mobile-first
- 💾 Persistencia local con Capacitor Storage
- 🎯 Prioridades y categorías
- 📅 Fechas de vencimiento
- 🔍 Búsqueda y filtros avanzados
- 📊 Estadísticas de tareas
- 🌙 Soporte para modo oscuro
- ⚡ Angular Signals para state management reactivo

## 🛠️ Tecnologías

- **Framework**: Ionic 7 + Angular 17
- **Estilos**: Tailwind CSS
- **State Management**: Angular Signals
- **Persistencia**: Capacitor Preferences
- **TypeScript**: Tipado fuerte
- **Arquitectura**: Standalone Components

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── core/              # Servicios core
│   │   └── services/
│   │       ├── storage.service.ts
│   │       └── todo.service.ts
│   ├── features/          # Módulos de características
│   │   └── todos/
│   │       └── pages/
│   │           ├── todo-list/
│   │           └── todo-detail/
│   ├── models/            # Interfaces y tipos
│   │   └── todo.model.ts
│   ├── shared/            # Componentes compartidos
│   │   └── components/
│   │       ├── todo-item/
│   │       └── empty-state/
│   ├── app.component.ts
│   └── app.routes.ts
├── theme/                 # Variables de tema
└── global.scss           # Estilos globales
```

## 🏗️ Arquitectura

### Servicios Core

- **StorageService**: Manejo de persistencia local
- **TodoService**: Lógica de negocio con Signals

### Componentes Reutilizables

- **TodoItemComponent**: Item individual de tarea
- **EmptyStateComponent**: Estado vacío genérico

### Modelos

- Interfaces TypeScript bien definidas
- Enums para prioridades y categorías
- DTOs para operaciones CRUD

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm start

# Build para producción
npm run build

# Agregar plataforma iOS
npx cap add ios

# Agregar plataforma Android
npx cap add android

# Sincronizar con plataformas nativas
npx cap sync
```

## 🎯 Comandos Útiles

```bash
# Servir la aplicación
npm start

# Ejecutar tests
npm test

# Lint
npm run lint

# Build
npm run build

# Abrir en Android Studio
npx cap open android

# Abrir en Xcode
npx cap open ios
```

## 🎨 Personalización

### Colores

Los colores se pueden personalizar en:

- `src/theme/variables.scss` - Variables de Ionic
- `tailwind.config.js` - Colores de Tailwind

### Componentes

Todos los componentes son standalone y pueden ser reutilizados fácilmente.

## 📱 Características de la App

### Lista de Tareas

- Visualización de todas las tareas
- Filtros por estado (todas, pendientes, completadas)
- Búsqueda por texto
- Filtros por prioridad y categoría
- Estadísticas en tiempo real
- Pull to refresh

### Detalle de Tarea

- Edición completa de la tarea
- Cambio de estado
- Configuración de prioridad y categoría
- Asignación de fecha de vencimiento
- Información de creación y actualización

### Gestión de Tareas

- Crear nuevas tareas
- Editar tareas existentes
- Marcar como completadas
- Eliminar tareas
- Deslizar para acciones rápidas

## 🔒 Buenas Prácticas Implementadas

- ✅ Standalone Components (Angular 17+)
- ✅ Signals para state management reactivo
- ✅ Tipado fuerte con TypeScript
- ✅ Arquitectura modular y escalable
- ✅ Componentes reutilizables
- ✅ Separación de responsabilidades
- ✅ Path aliases para imports limpios
- ✅ Persistencia local segura
- ✅ UI/UX moderna y accesible

## 📄 Licencia

MIT

## 👨‍💻 Autor

Desarrollado siguiendo las mejores prácticas de desarrollo móvil con Ionic.
