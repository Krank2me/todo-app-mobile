# Instrucciones de Instalación

## Paso 1: Instalar Dependencias

Abre una terminal (PowerShell o CMD) en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Este comando instalará todas las dependencias necesarias:

- Angular 17
- Ionic 7
- Capacitor 5
- Tailwind CSS
- TypeScript
- Y todas las demás dependencias

## Paso 2: Inicializar Capacitor (Opcional)

Si quieres ejecutar la app en dispositivos móviles:

```bash
npx cap init
```

## Paso 3: Ejecutar la Aplicación

Una vez instaladas las dependencias, ejecuta:

```bash
npm start
```

O también puedes usar:

```bash
ionic serve
```

La aplicación se abrirá en `http://localhost:8100`

## Paso 4: Agregar Plataformas Móviles (Opcional)

### Para Android:

```bash
npx cap add android
npx cap sync
npx cap open android
```

### Para iOS (solo en Mac):

```bash
npx cap add ios
npx cap sync
npx cap open ios
```

## Solución de Problemas

Si encuentras errores durante la instalación:

1. **Verifica que tienes Node.js instalado:**

   ```bash
   node --version
   npm --version
   ```

2. **Limpia la caché de npm si es necesario:**

   ```bash
   npm cache clean --force
   ```

3. **Si hay conflictos de versiones:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

## Estructura del Proyecto

El proyecto ya está completamente configurado con:

✅ Arquitectura modular (core, shared, features)
✅ Angular Signals para state management
✅ Tailwind CSS configurado
✅ Capacitor Storage para persistencia
✅ Componentes reutilizables
✅ Páginas de lista y detalle de TODOs
✅ Servicios con CRUD completo
✅ Modelos TypeScript bien definidos
✅ Path aliases configurados

## Próximos Pasos

Después de instalar las dependencias, la aplicación estará lista para usar. Puedes:

1. Crear nuevas tareas
2. Editar tareas existentes
3. Marcar como completadas
4. Filtrar por estado, prioridad y categoría
5. Buscar tareas
6. Ver estadísticas

¡Disfruta tu nueva TODO App! 🚀
