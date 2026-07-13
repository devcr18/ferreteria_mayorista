# Ferreteria Mayorista Pro

Aplicacion full-stack para una ferreteria mayorista orientada a compras por volumen, proveedores, pedidos profesionales y gestion de catalogo industrial.

## Stack

- Frontend: React, Vite, TypeScript, TailwindCSS, MUI, Zustand y Axios.
- Backend: Java 21, Spring Boot, Spring Security, JWT, JPA/Hibernate y MySQL.
- Infraestructura: Docker Compose con servicios separados para frontend, backend y base de datos.

## Modulos principales

- Catalogo mayorista con productos de ferreteria, stock alto y busqueda.
- Pedidos al por mayor mediante carrito y cantidades editables.
- Ofertas por volumen visibles en el contenido y etiquetas comerciales.
- Panel de clientes para historial de pedidos.
- Panel de proveedores para crear, modificar y bloquear productos propios.
- Panel administrativo para gestionar clientes, proveedores y productos.

## Puertos

- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- MySQL: 3306

## Arranque en desarrollo

```bash
docker compose up --build
```

Tambien puede usarse:

```bash
docker-compose up --build
```

## Usuarios demo

- Cliente: `cliente_mayorista`
- Proveedor: `proveedor_ferrepro`
- Admin: `admin_ferreteria`

Las contrasenas mantienen las credenciales demo del proyecto base.

## Base de datos

La base se llama `ferreteria_mayorista` y se inicializa con productos de:

- herramientas
- materiales de construccion
- tornilleria
- electricidad
- plomeria
- pinturas
- seguridad industrial
- adhesivos
- consumibles de taller

Los datos persistentes de esta version usan `mysql_data_ferreteria`, separado de otros entornos locales.
