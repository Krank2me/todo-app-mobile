# TODO Mobile App

Una aplicación móvil moderna de gestión de tareas construida con Ionic, Angular, Firebase y Tailwind CSS.

## 🚀 Características

- ✅ CRUD completo de tareas
- 🔥 **Sincronización en tiempo real con Firebase Firestore**
- 🎨 UI moderna con Tailwind CSS
- 📱 Diseño responsive y mobile-first
- ☁️ **Persistencia en la nube con Firebase**
- 🎯 Prioridades y categorías personalizables
- 📅 Fechas de vencimiento con indicadores visuales
- 🔍 Búsqueda y filtros avanzados
- 📊 Estadísticas de tareas en tiempo real
- 🌙 Soporte para modo oscuro
- ⚡ Angular Signals para state management reactivo
- 🔄 **Sincronización automática entre dispositivos**
- ✏️ Edición inline con botones visibles
- 🗑️ Eliminación con confirmación

## 🛠️ Tecnologías

- **Framework**: Ionic 7 + Angular 17
- **Base de Datos**: Firebase Firestore
- **Estilos**: Tailwind CSS
- **State Management**: Angular Signals
- **Backend**: Firebase (AngularFire 17.1.0)
- **TypeScript**: Tipado fuerte
- **Arquitectura**: Standalone Components

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── core/              # Servicios core
│   │   └── services/
│   │       ├── firebase.service.ts      # CRUD con Firebase
│   │       ├── todo.service.ts          # Lógica de negocio
│   │       └── error-handler.service.ts # Manejo de errores
│   ├── features/          # Módulos de características
│   │   └── todos/
│   │       └── pages/
│   │           ├── todo-list/           # Lista principal
│   │           └── todo-detail/         # Edición de tareas
│   ├── models/            # Interfaces y tipos
│   │   └── todo.model.ts
│   ├── shared/            # Componentes compartidos
│   │   └── components/
│   │       ├── todo-item/               # Item con botones de acción
│   │       └── empty-state/
│   ├── app.component.ts
│   └── app.routes.ts
├── environments/          # Configuración de Firebase
│   ├── environment.ts
│   ├── environment.prod.ts
│   └── environment.template.ts
├── theme/                 # Variables de tema
└── global.scss           # Estilos globales
```

## 🏗️ Arquitectura

### Servicios Core

- **FirebaseService**: Integración con Firestore, sincronización en tiempo real
- **TodoService**: Lógica de negocio con Angular Signals
- **ErrorHandlerService**: Manejo centralizado de errores con toasts

### Componentes Reutilizables

- **TodoItemComponent**: Item individual con botones de editar/eliminar visibles
- **EmptyStateComponent**: Estado vacío genérico

### Modelos

- Interfaces TypeScript bien definidas
- Enums para prioridades y categorías
- DTOs para operaciones CRUD
- Manejo correcto de Timestamps de Firebase

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/Krank2me/todo-app-mobile.git
cd todo-app-mobile
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Firebase

1. Crea un proyecto en [Firebase Console](https://console.firebase.google.com/)
2. Habilita Firestore Database en modo de prueba
3. Copia las credenciales de Firebase
4. Crea los archivos de configuración:

```bash
# Copiar el template
cp src/environments/environment.template.ts src/environments/environment.ts
cp src/environments/environment.template.ts src/environments/environment.prod.ts
```

5. Edita `src/environments/environment.ts` y `src/environments/environment.prod.ts` con tus credenciales de Firebase

📖 **Para más detalles, consulta `FIREBASE_SETUP.md`**

### 4. Ejecutar la aplicación

```bash
# Desarrollo
npm start

# Build para producción
npm run build
```

### 5. Plataformas móviles (opcional)

```bash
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

- 📋 Visualización de todas las tareas sincronizadas con Firebase
- 🔍 Filtros por estado (todas, pendientes, completadas)
- 🔎 Búsqueda en tiempo real por texto
- 🎯 Filtros por prioridad y categoría
- 📊 Estadísticas actualizadas automáticamente
- 🔄 Sincronización automática entre dispositivos
- ✏️ Botones de editar/eliminar visibles en cada tarea
- 👆 Deslizar para acciones adicionales

### Detalle de Tarea

- ✏️ Edición completa de la tarea
- ✅ Cambio de estado (completada/pendiente)
- 🎯 Configuración de prioridad (Low, Medium, High, Urgent)
- 📁 Selección de categoría (Personal, Work, Shopping, Health, Other)
- 📅 Asignación de fecha de vencimiento con indicador visual
- ⏰ Información de creación y última actualización
- 🗑️ Eliminación con confirmación

### Gestión de Tareas

- ➕ Crear nuevas tareas con AlertController
- ✏️ Editar tareas con botones visibles o deslizando
- ✅ Marcar como completadas con checkbox
- 🗑️ Eliminar tareas con confirmación de seguridad
- 🔄 Sincronización instantánea con Firebase
- 💾 Persistencia automática en la nube

## 🔒 Buenas Prácticas Implementadas

- ✅ Standalone Components (Angular 17+)
- ✅ Signals para state management reactivo
- ✅ Tipado fuerte con TypeScript
- ✅ Arquitectura modular y escalable
- ✅ Componentes reutilizables
- ✅ Separación de responsabilidades
- ✅ Path aliases para imports limpios
- ✅ **Firebase Firestore para persistencia en la nube**
- ✅ **Sincronización en tiempo real con onSnapshot**
- ✅ **Manejo correcto de Timestamps de Firebase**
- ✅ **Manejo de errores centralizado**
- ✅ **Protección de credenciales con .gitignore**
- ✅ UI/UX moderna y accesible

## � Firebase

Esta aplicación utiliza Firebase Firestore para:

- **Persistencia en la nube**: Todas las tareas se guardan en Firestore
- **Sincronización en tiempo real**: Los cambios se reflejan instantáneamente
- **Multi-dispositivo**: Accede a tus tareas desde cualquier lugar
- **Escalabilidad**: Firebase maneja automáticamente el crecimiento

### Configuración de Firebase

1. Consulta `FIREBASE_SETUP.md` para instrucciones detalladas
2. Revisa `FIREBASE_BEST_PRACTICES.md` para optimizaciones y mejores prácticas
3. Las credenciales están protegidas en `.gitignore`
4. Usa `environment.template.ts` como base para tu configuración

### Reglas de Seguridad

Actualmente en modo de desarrollo (permitir todo). Para producción:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /todos/{todoId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## 📚 Documentación Adicional

- `FIREBASE_SETUP.md` - Guía completa de configuración de Firebase
- `FIREBASE_BEST_PRACTICES.md` - Optimizaciones y mejores prácticas
- `firestore.rules` - Reglas de seguridad para Firestore

## �📄 Licencia

MIT

## 👨‍💻 Autor

Desarrollado siguiendo las mejores prácticas de desarrollo móvil con Ionic y Firebase.
