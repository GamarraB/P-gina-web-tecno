
# TechStore Perú - Tienda de Tecnología

Este es un proyecto [Next.js](https://nextjs.org) con sistema de autenticación y panel de administración.

## Comenzar

Primero, ejecuta el servidor de desarrollo:

```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

## 🔐 Acceso al Panel de Administración

### Crear Usuario Administrador

Para acceder al panel de administración (`/admin`), necesitas crear un usuario con rol de administrador en la base de datos:

1. **Registra un usuario normal** en `/login` (clic en "Crear cuenta")
2. **Actualiza el rol en la base de datos** ejecutando este SQL:

```sql
UPDATE users 
SET role = 'app20251203202207kipiztvflm_v1_admin_user' 
WHERE email = 'tu-email@ejemplo.com';
```

3. **Cierra sesión y vuelve a iniciar sesión** para que los cambios surtan efecto
4. **Accede al panel admin** en `/admin`

### Roles Disponibles

- **Usuario normal**: `app20251203202207kipiztvflm_v1_user` (rol por defecto)
- **Administrador**: `app20251203202207kipiztvflm_v1_admin_user` (acceso completo al panel admin)

### Funcionalidades del Panel Admin

El panel de administración (`/admin`) incluye:

- ✅ **Gestión de Productos**: Crear, editar y eliminar productos
- ✅ **Gestión de Órdenes**: Ver y administrar pedidos de clientes
- ✅ **Gestión de Reparaciones**: Administrar solicitudes de servicio técnico

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── admin/          # Panel de administración (requiere rol admin)
│   ├── catalog/        # Catálogo de productos
│   ├── login/          # Página de login/registro
│   └── next_api/       # API routes
├── components/
│   ├── admin/          # Componentes del panel admin
│   ├── auth/           # Componentes de autenticación
│   └── store/          # Componentes de la tienda
└── lib/                # Utilidades y helpers
```

## 🛠️ Tecnologías

- **Next.js 15** - Framework React
- **TypeScript** - Tipado estático
- **Tailwind CSS v4** - Estilos
- **Framer Motion** - Animaciones
- **PostgreSQL** - Base de datos (vía PostgREST)
- **JWT** - Autenticación

## 📚 Más Información

- [Documentación de Next.js](https://nextjs.org/docs)
- [Tutorial de Next.js](https://nextjs.org/learn)
- [Repositorio de Next.js en GitHub](https://github.com/vercel/next.js)
