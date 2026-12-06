# 🍕 La Masa --- Pizzería Online

Aplicación web desarrollada como proyecto integrador de **Programación
en Nuevas Tecnologías 2 (PNT2)**.

La Masa es una plataforma de una pizzería que permite a los clientes
consultar productos, gestionar su carrito de compras, confirmar pedidos,
registrarse, iniciar sesión, administrar su perfil y consultar su
historial de compras. Además, incorpora un panel administrativo para
gestionar productos y clientes, junto con un Dashboard que permite
visualizar estadísticas del negocio mediante gráficos y generar análisis
automáticos utilizando inteligencia artificial (Google Gemini).

El proyecto utiliza Vue 3, Vue Router, Pinia y Supabase. También
incorpora funcionalidades de Progressive Web App (PWA) y automatización
de integración y despliegue continuo mediante GitHub Actions y Render.

------------------------------------------------------------------------

## 📑 Tabla de contenidos

-   [Descripción del proyecto](#-descripción-del-proyecto)
-   [Objetivos](#-objetivos)
-   [Tecnologías utilizadas](#-tecnologías-utilizadas)
-   [Funcionalidades](#-funcionalidades)
-   [Roles y permisos](#-roles-y-permisos)
-   [Arquitectura](#-arquitectura)
-   [Estructura del proyecto](#-estructura-del-proyecto)
-   [Instalación y ejecución local](#-instalación-y-ejecución-local)
-   [Configuración de Supabase](#-configuración-de-supabase)
-   [Variables de entorno](#-variables-de-entorno)
-   [Progressive Web App (PWA)](#-progressive-web-app-pwa)
-   [Integración y despliegue continuo
    (CI/CD)](#-integración-y-despliegue-continuo-cicd)
-   [Despliegue](#-despliegue)
-   [Autores](#-autores)

------------------------------------------------------------------------

## 📖 Descripción del proyecto

La Masa es una aplicación web orientada a la comercialización y gestión
de productos de una pizzería.

Permite a los clientes navegar por el catálogo de productos activos,
filtrarlos por categoría o nombre, agregarlos al carrito, confirmar su
compra y gestionar su cuenta junto con su historial de pedidos.

También cuenta con funcionalidades administrativas que permiten
gestionar el catálogo de productos y los clientes registrados.

La aplicación utiliza Supabase como Backend as a Service (BaaS),
proporcionando autenticación, persistencia de datos y funcionalidades
administrativas.

------------------------------------------------------------------------

## 🎯 Objetivos

-   Desarrollar una aplicación web utilizando Vue 3 y Composition API.
-   Implementar navegación mediante Vue Router.
-   Gestionar estados compartidos utilizando Pinia.
-   Implementar autenticación y roles de usuario.
-   Permitir la confirmación de compras y el registro de pedidos.
-   Ofrecer al cliente la consulta de su historial de pedidos
    realizados.
-   Realizar operaciones de alta, modificación, borrado lógico
    (activar/desactivar) y eliminación de productos.
-   Gestionar la administración de clientes registrados.
-   Integrar una base de datos mediante Supabase.
-   Implementar una Progressive Web App (PWA).
-   Automatizar la integración y el despliegue mediante GitHub Actions.
-   Publicar la aplicación utilizando Render.

------------------------------------------------------------------------

## 🛠️ Tecnologías utilizadas

  -----------------------------------------------------------------------
  Tecnología                          Utilización
  ----------------------------------- -----------------------------------
  Vue 3                               Desarrollo de interfaces de usuario

  Composition API                     Organización de la lógica de
                                      componentes

  Vite                                Desarrollo y compilación

  Vue Router                          Navegación entre vistas

  Pinia                               Gestión de estado compartido

  Supabase                            Backend as a Service

  Supabase Auth                       Autenticación

  Supabase Database                   Persistencia de datos

  Supabase Edge Functions             Operaciones administrativas

  Row Level Security (RLS)            Seguridad y autorización de datos

  Vite PWA Plugin                     Implementación de PWA

  Git                                 Control de versiones

  GitHub                              Repositorio y colaboración

  GitHub Actions                      Automatización CI/CD

  Render                              Hosting y despliegue

  Chart.js                            Visualización de estadísticas
                                      mediante gráficos

  Google Gemini                       Generación de análisis del
                                      Dashboard mediante IA

  Marked                              Interpretación y renderizado del
                                      contenido Markdown generado por
                                      Gemini
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## ✨ Funcionalidades

### 🛍️ Catálogo de productos

-   Visualización del catálogo de pizzas activas.
-   Filtro por categoría y búsqueda por nombre.
-   Consulta de información de los productos.
-   Obtención de productos desde Supabase.

### 🛒 Carrito de compras y confirmación de pedido

-   Agregar productos al carrito.
-   Incrementar y disminuir cantidades.
-   Eliminar productos.
-   Vaciar el carrito.
-   Visualizar la cantidad total de productos.
-   Calcular el importe total.
-   Mostrar un mensaje cuando el carrito está vacío.
-   Confirmar la compra, registrando el pedido en Supabase y vaciando el
    carrito automáticamente.

El estado del carrito se administra mediante Pinia, permitiendo
compartir la información entre los componentes que lo utilizan.

### 🔐 Autenticación

-   Registro de usuarios.
-   Inicio de sesión.
-   Recuperación de la sesión.
-   Cierre de sesión.
-   Diferenciación de accesos según el rol.

La autenticación se realiza mediante Supabase Auth.

### 📦 Administración de productos

El administrador puede gestionar el catálogo de productos mediante las
siguientes operaciones:

-   Alta de nuevos productos.
-   Modificación de productos existentes.
-   Activación y desactivación de productos (borrado lógico).
-   Eliminación física de productos.

**Borrado lógico:** permite desactivar un producto sin eliminarlo de la
base de datos. Los productos desactivados dejan de mostrarse en el
catálogo público, pero permanecen almacenados en Supabase y pueden
volver a activarse.

**Eliminación física:** elimina definitivamente el registro del producto
de la base de datos.

### 👥 Administración de clientes

El panel administrativo permite:

-   Visualizar clientes registrados.
-   Modificar nombre, teléfono y dirección.
-   Modificar el email de un cliente.
-   Otorgar o quitar el rol de administrador a otros usuarios.
-   Eliminar clientes registrados.

Al eliminar un cliente, también se elimina su cuenta de Supabase Auth y
su registro de la tabla `clientes`. Sus pedidos se conservan en la tabla
`pedidos`, pero el campo `cliente_id` queda en `NULL`, por lo que dejan
de estar asociados a una cuenta existente.

No se permite eliminar cuentas que tengan el rol de administrador.
Además, el administrador que está utilizando el panel no puede
eliminarse a sí mismo.

Las operaciones administrativas que requieren permisos privilegiados se
realizan mediante la Supabase Edge Function `administrar-clientes`.

### 📊 Dashboard administrativo e inteligencia artificial

La aplicación incorpora un Dashboard exclusivo para administradores que
permite consultar información estadística del negocio y obtener un
análisis mediante inteligencia artificial.

**Estadísticas y gráficos:**

-   Visualización de indicadores del negocio.
-   Representación de estadísticas mediante gráficos utilizando
    Chart.js.
-   Consulta de información relevante para el seguimiento de la
    actividad de la pizzería.

**Análisis mediante inteligencia artificial:**

-   Generación de un informe automático a partir de las estadísticas del
    Dashboard.
-   Integración con Google Gemini para interpretar los datos y producir
    un análisis en lenguaje natural.
-   Presentación del resultado en formato Markdown, procesado mediante
    Marked para su visualización en la interfaz.

La comunicación con Gemini se realiza mediante una Supabase Edge
Function denominada `resumen-dashboard`, que valida la sesión del
usuario y comprueba que tenga permisos de administrador antes de
procesar la solicitud.

### 👤 Perfil de usuario e historial de pedidos

Los usuarios autenticados pueden acceder a la sección **Mi perfil**
para:

-   Consultar y actualizar la información personal correspondiente a su
    cuenta (nombre, teléfono y dirección).
-   Consultar su **historial de pedidos**, visualizando el número de
    pedido, la fecha, el detalle de productos comprados y el importe
    total de cada compra.

------------------------------------------------------------------------

## 👤 Roles y permisos

La aplicación contempla dos roles principales.

### Cliente

Puede:

-   Navegar por el catálogo de productos activos.
-   Consultar y filtrar productos.
-   Gestionar el carrito y confirmar compras.
-   Registrarse e iniciar sesión.
-   Administrar su perfil personal.
-   Consultar su historial de pedidos.

### Administrador

Puede:

-   Acceder al panel administrativo.
-   Crear y editar productos.
-   Activar y desactivar productos (borrado lógico).
-   Consultar clientes registrados.
-   Modificar información y emails de clientes.
-   Otorgar o quitar el rol de administrador a otros usuarios.
-   Eliminar clientes que no sean administradores, conservando sus
    pedidos sin mantenerlos asociados a una cuenta eliminada.

El panel impide que el administrador elimine su propia cuenta. Los
permisos se complementan con políticas de seguridad implementadas en
Supabase.

------------------------------------------------------------------------

## 🏗️ Arquitectura

La Masa está desarrollada como una **SPA (Single Page Application)**
utilizando Vue 3.

El frontend se comunica directamente con Supabase para consultar y
modificar información.

La aplicación organiza su código en componentes, composables, servicios,
stores y vistas.

### Componentes

Los componentes permiten reutilizar partes de la interfaz.

-   `AppHeader.vue`: encabezado de la aplicación.
-   `AppFooter.vue`: pie de página.
-   `ProductoCard.vue`: representación de un producto.

### Composables

Los composables permiten reutilizar lógica de Vue entre diferentes
componentes.

  -----------------------------------------------------------------------
  Composable                          Responsabilidad
  ----------------------------------- -----------------------------------
  `useAuth.js`                        Lógica relacionada con la
                                      autenticación.

  `useCarrito.js`                     Acceso a las funcionalidades del
                                      carrito.

  `useClientes.js`                    Lógica relacionada con clientes.

  `useProductos.js`                   Lógica relacionada con productos y
                                      su estado activo/inactivo.

  `usePedidos.js`                     Lógica relacionada con el registro
                                      y la consulta de pedidos.
  -----------------------------------------------------------------------

### Services

La carpeta `services` centraliza las operaciones relacionadas con la
comunicación con Supabase.

  ----------------------------------------------------------------------------
  Archivo                       Responsabilidad
  ----------------------------- ----------------------------------------------
  `supabase.js`                 Configuración del cliente de Supabase.

  `authService.js`              Operaciones de autenticación.

  `administradoresService.js`   Verifica si un usuario pertenece al rol de
                                administrador mediante la tabla
                                `administradores`.

  `clientesService.js`          Operaciones relacionadas con clientes.

  `estadisticasService.js`      Obtiene y procesa las estadísticas del
                                Dashboard: pedidos, ventas totales, clientes
                                registrados, productos activos, ventas
                                mensuales, productos más vendidos y pedidos
                                recientes.

  `pedidosService.js`           Creación de pedidos y obtención del historial
                                por cliente.

  `productosService.js`         Operaciones relacionadas con productos y
                                borrado lógico.

  `resumenIAService.js`         Comunicación con la Edge Function
                                `resumen-dashboard` para solicitar el análisis
                                de estadísticas mediante Gemini.
  ----------------------------------------------------------------------------

### Store

Pinia permite administrar el estado compartido del carrito.

`carritoStore.js` contiene:

-   `items`: productos agregados al carrito.
-   `cantidadTotal`: cantidad total de unidades.
-   `total`: importe total del carrito.
-   Acciones para agregar, aumentar, disminuir, eliminar y vaciar
    productos. Pinia se inicializa en `main.js` mediante `createPinia()`
    y se registra en la aplicación Vue con `app.use()`, permitiendo que
    los componentes accedan al estado compartido de las stores.

### Router

Vue Router permite navegar entre las diferentes vistas de la aplicación
y proteger las rutas que requieren autenticación o permisos de
administrador.

------------------------------------------------------------------------

## 📁 Estructura del proyecto
```text
pizzeria-inicial/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── cd.yml
|___dev-dist
|       |__registerSw.js
|       |__sw.js
|       |__workbox-7e5eb42b.js
├── public/
│   ├── icon-192.png
│   └── icon-512.png
├── src/
│   ├── assets/
│   │   ├── admin.css
│   │   ├── carrito.css
│   │   ├── dashboard.css
│   │   ├── main.css
│   │   └── usuario.css
│   ├── components/
│   │   ├── AppFooter.vue
│   │   ├── AppHeader.vue
│   │   └── ProductoCard.vue
│   ├── composables/
│   │   ├── useAuth.js
│   │   ├── useCarrito.js
│   │   ├── useClientes.js
│   │   ├── usePedidos.js
│   │   └── useProductos.js
│   ├── router/
│   │   └── index.js
│   ├── services/
│   │   ├── administradoresService.js
│   │   ├── authService.js
│   │   ├── clientesService.js
│   │   ├── estadisticasService.js
│   │   ├── pedidosService.js
│   │   ├── productosService.js
│   │   ├── resumenIAService.js
│   │   └── supabase.js
│   ├── stores/
│   │   └── carritoStore.js
│   ├── views/
│   │   ├── AdminClientesView.vue
│   │   ├── AdminDashboardView.vue
│   │   ├── AdminView.vue
│   │   ├── CarritoView.vue
│   │   ├── HomeView.vue
│   │   ├── LoginView.vue
│   │   ├── MiPerfilView.vue
│   │   ├── ProductosView.vue
│   │   └── RegistroView.vue
│   ├── App.vue
│   └── main.js
├── .env
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```
------------------------------------------------------------------------

## 🚀 Instalación y ejecución local

### Requisitos previos

-   Node.js.
-   npm.
-   Git.
-   Una cuenta de Supabase.

### 1. Clonar el repositorio

``` bash
git clone https://github.com/rulioMicaelaOrt/TP2-PNT2-Proyecto-Integrador-Pizzeria.git
```

### 2. Ingresar al proyecto

``` bash
cd TP2-PNT2-Proyecto-Integrador-Pizzeria
```

### 3. Instalar dependencias

``` bash
npm install
```

### 4. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto.

``` env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_PUBLISHABLE_KEY=tu_clave_publishable
```

Completar los valores utilizando las credenciales del proyecto Supabase.

### 5. Ejecutar la aplicación

``` bash
npm run dev
```

Vite iniciará el servidor de desarrollo y mostrará la URL local para
acceder a la aplicación.

### 6. Compilar para producción

``` bash
npm run build
```

Los archivos compilados se generan en la carpeta `dist`.

### 7. Previsualizar la compilación

``` bash
npm run preview
```

------------------------------------------------------------------------

## 🗄️ Configuración de Supabase

Supabase se utiliza como backend de la aplicación.

### Supabase Auth

Se utiliza para:

-   Registrar usuarios.
-   Iniciar sesión.
-   Recuperar sesiones.
-   Cerrar sesión.
-   Administrar usuarios autenticados.

### Tabla `productos`

Almacena el catálogo de pizzas de la pizzería:

-   Identificador del producto.
-   Nombre, descripción, categoría, precio, imagen y emoji.
-   Indicador de producto destacado (`destacado`).
-   Estado de disponibilidad (`activo`), utilizado para el borrado
    lógico de productos.

### Tabla `clientes`

La tabla pública `clientes` almacena información complementaria de los
usuarios.

Entre los datos administrados se encuentran:

-   Identificador del usuario.
-   Nombre.
-   Email.
-   Teléfono.
-   Dirección.

### Tabla `pedidos`

Registra las compras confirmadas por los clientes:

-   Identificador del pedido (`id`).
-   Fecha y hora de creación (`created_at`).
-   Identificador del cliente (`cliente_id`).
-   Importe total del pedido (`total`).
-   Detalle de los productos comprados (`items` en formato JSON).

### Tabla `administradores`

Almacena los usuarios que tienen permisos de administrador dentro de la
aplicación.

Sus columnas son:

-   `id`: identificador del registro.
-   `usuario_id`: identificador UUID del usuario correspondiente en
    Supabase Auth.

Esta tabla permite identificar qué usuarios tienen el rol de
administrador. El servicio `administradoresService.js` consulta esta
tabla para verificar los permisos del usuario.

### Row Level Security (RLS)

Se implementan políticas de seguridad para controlar el acceso a los
datos.

Las políticas contemplan:

-   Consulta del perfil propio.
-   Inserción y modificación del perfil propio.
-   Registro y consulta de los pedidos propios del cliente autenticado.
-   Acceso administrativo a productos y clientes.
-   Operaciones administrativas autorizadas.

### Edge Function `administrar-clientes`

La aplicación utiliza una Supabase Edge Function para realizar
operaciones administrativas que requieren permisos privilegiados.

Sus responsabilidades son:

-   Verificar que exista una sesión válida.
-   Comprobar que el usuario que realiza la solicitud tenga permisos de
    administrador mediante la función RPC `es_administrador()`.
-   Modificar el email tanto en Supabase Auth como en la tabla pública
    `clientes`.
-   Otorgar o quitar el rol de administrador mediante la tabla
    `administradores`.
-   Eliminar la cuenta de Supabase Auth y el registro correspondiente de
    `clientes`.
-   Antes de eliminar un cliente, desvincular sus pedidos actualizando
    `pedidos.cliente_id` a `NULL`, para conservar el historial de
    compras aunque la cuenta ya no exista.
-   Impedir la eliminación de cuentas que tengan el rol de
    administrador.

Las operaciones privilegiadas se realizan del lado servidor mediante la
clave `service_role`, que nunca debe exponerse en el frontend.

### Edge Function `resumen-dashboard`

La aplicación utiliza una Supabase Edge Function para generar análisis
de las estadísticas del Dashboard mediante Google Gemini.

Sus responsabilidades son:

-   Recibir las estadísticas enviadas desde el frontend.
-   Validar el token de autenticación del usuario.
-   Verificar que el usuario tenga el rol de administrador mediante la
    función RPC `es_administrador()`.
-   Comunicarse con la API de Google Gemini.
-   Devolver el análisis generado para mostrarlo en el Dashboard.

La clave de acceso a Gemini se configura como un secret de Supabase:

`GEMINI_API_KEY`

## Esta clave se utiliza exclusivamente del lado servidor y nunca debe exponerse en el frontend ni subirse al repositorio.

## 🔐 Variables de entorno y secrets

El proyecto utiliza variables de entorno para configurar la conexión con
los servicios externos y proteger las credenciales.

### Variables del frontend

Crear un archivo `.env` en la raíz del proyecto con las siguientes
variables:

``` env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_PUBLISHABLE_KEY=tu_clave_publishable
```

Estas variables permiten que la aplicación frontend se conecte con
Supabase.

Para producción, deben configurarse también en las variables de entorno
de Render.

### Secrets de Supabase

La Edge Function `resumen-dashboard` utiliza el siguiente secret:

-   `GEMINI_API_KEY`: clave de acceso a la API de Google Gemini.

Este secret se configura en Supabase y se utiliza exclusivamente del
lado servidor.

### Secrets de GitHub Actions

Para automatizar el despliegue mediante GitHub Actions se utiliza:

-   `RENDER_DEPLOY_HOOK`: URL del Deploy Hook de Render, utilizada por
    el workflow de CD.

Este valor debe configurarse en los secrets del repositorio de GitHub.

------------------------------------------------------------------------

## 📱 Progressive Web App (PWA)

La aplicación incorpora funcionalidades de Progressive Web App mediante
`vite-plugin-pwa`.

Características implementadas:

-   Manifest de la aplicación.
-   Nombre y nombre corto.
-   Iconos de 192x192 y 512x512.
-   Configuración de colores.
-   Modo de visualización standalone.
-   Service Worker.
-   Precaching de recursos estáticos.
-   Actualización automática del Service Worker.
-   Instalación desde el navegador.

La aplicación puede instalarse en dispositivos compatibles y utilizarse
como una aplicación independiente.

------------------------------------------------------------------------

## 🔄 Integración y despliegue continuo (CI/CD)

El proyecto utiliza GitHub Actions para automatizar la integración y el
despliegue.

Los workflows se encuentran en:

``` text
.github/workflows/
├── ci.yml
└── cd.yml
```

### Continuous Integration (CI)

El workflow `ci.yml` se ejecuta ante:

-   Push a la rama `master`.
-   Pull Requests dirigidos a `master`.

Sus tareas son:

1.  Descargar el código del repositorio.
2.  Configurar Node.js.
3.  Instalar dependencias.
4.  Compilar la aplicación.
5.  Verificar que la compilación finalice correctamente.

La compilación se realiza mediante:

``` bash
npm ci
npm run build
```

### Continuous Deployment (CD)

El workflow `cd.yml` se ejecuta cuando finaliza el workflow
`CI - La Masa`.

El despliegue se realiza únicamente cuando el CI finaliza exitosamente.

Sus tareas son:

1.  Esperar la finalización del CI.
2.  Verificar que el CI haya terminado correctamente.
3.  Activar el Deploy Hook de Render.
4.  Iniciar el despliegue de la aplicación.

El Deploy Hook se almacena como secreto de GitHub Actions:

``` text
RENDER_DEPLOY_HOOK
```

La URL del Deploy Hook no se almacena directamente en el código del
repositorio.

------------------------------------------------------------------------

## 🌐 Despliegue

La aplicación se encuentra desplegada en Render como Static Site.

### URL de producción

https://tp2-pnt2-proyecto-integrador-pizzeria.onrender.com

### Configuración de Render

  Parámetro           Valor
  ------------------- --------------------------------
  Tipo de servicio    Static Site
  Rama                master
  Build Command       `npm install && npm run build`
  Publish Directory   `dist`

Render publica los archivos generados por Vite y permite acceder a la
aplicación desde internet.

El despliegue también puede activarse desde GitHub Actions mediante el
workflow de CD.

------------------------------------------------------------------------

## 👩‍💻 Autores

Proyecto desarrollado para la materia Programación en Nuevas Tecnologías
2 (PNT2).

-   Micaela Rulio
-   Salomón Duek

------------------------------------------------------------------------

## 📄 Licencia

Proyecto académico desarrollado con fines educativos.
