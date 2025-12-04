
# Acceso al Panel de Administrador

## 🔐 Cómo acceder al panel de administrador

### Requisitos previos
1. Tener una cuenta registrada en el sistema
2. La cuenta debe tener permisos de administrador

### Pasos para acceder:

1. **Iniciar sesión**
   - Ve a `/login`
   - Ingresa tus credenciales (email y contraseña)

2. **Verificar permisos de administrador**
   - Tu cuenta debe tener el campo `isAdmin: true` en la base de datos
   - Esto se configura en la tabla de usuarios

3. **Acceder al panel**
   - Una vez iniciada la sesión con una cuenta de administrador
   - Verás la opción "Admin" en el menú de navegación del header
   - Haz clic en "Admin" o navega directamente a `/admin`

### Funcionalidades del panel de administrador:

El panel de administrador (`/admin`) incluye tres secciones principales:

1. **Gestión de Productos** (`ProductsManager`)
   - Crear nuevos productos
   - Editar productos existentes
   - Eliminar productos
   - Ver lista completa de productos

2. **Gestión de Pedidos** (`OrdersManager`)
   - Ver todos los pedidos realizados
   - Actualizar estado de pedidos
   - Ver detalles de cada pedido

3. **Gestión de Cotizaciones de Reparación** (`RepairQuotesManager`)
   - Ver solicitudes de reparación
   - Gestionar cotizaciones
   - Actualizar estado de reparaciones

### Nota de seguridad:
- El acceso al panel está protegido por autenticación
- Solo usuarios con `isAdmin: true` pueden ver y acceder al panel
- Si no tienes permisos de administrador, la opción "Admin" no aparecerá en el menú
