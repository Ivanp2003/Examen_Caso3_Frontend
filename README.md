# Frontend - Sistema de Gestión de Citas Médicas

Aplicación web desarrollada con React y Vite para gestionar citas médicas, interfaz de usuario del sistema

## 🚀 Tecnologías
- React 18
- Vite 7.3.1
- React Router DOM
- Axios
- CSS3
- LocalStorage para gestión de sesión
- JavaScript ES6+

## 📋 Características
- Autenticación con JWT
- CRUD completo de Pacientes, Especialidades y Citas
- Rutas protegidas con validación de token
- Sistema de notificaciones internas
- Diseño responsivo y profesional
- Interceptor automático de tokens
- Manejo de errores y validaciones
- Estado de carga en operaciones asíncronas

## 🎨 Estructura del Proyecto

```
src/
├── components/
│   ├── Navbar.jsx           # Barra de navegación principal
│   ├── ProtectedRoute.jsx   # Componente de rutas protegidas
│   └── Notificaciones.jsx   # Sistema de notificaciones
├── context/
│   └── NotificacionesContext.jsx # Contexto global de notificaciones
├── hooks/
│   └── useNotificaciones.js  # Hook personalizado para notificaciones
├── pages/
│   ├── Login.jsx            # Página de inicio de sesión
│   ├── Dashboard.jsx        # Panel principal con estadísticas
│   ├── Especialidades.jsx   # Gestión de especialidades médicas
│   ├── Pacientes.jsx        # Gestión de pacientes
│   └── Citas.jsx            # Gestión de citas médicas
├── services/
│   ├── api.js               # Configuración base de Axios
│   ├── authService.js       # Servicio de autenticación
│   ├── especialidadService.js # CRUD de especialidades
│   ├── pacienteService.js   # CRUD de pacientes
│   └── citaService.js       # CRUD de citas
├── App.jsx                   # Componente principal con rutas
├── main.jsx                  # Punto de entrada de la aplicación
└── index.css                 # Estilos globales
```

## 🔌 Conexión con el Backend

### Configuración de API
- **URL Base**: `http://localhost:8080/api`
- **Autenticación**: Token JWT en header `Authorization: Bearer {token}`
- **Timeout**: 10 segundos por petición

### Endpoints Utilizados

#### Autenticación
```
POST /api/auth/login - Iniciar sesión
```

#### Especialidades (requiere autenticación)
```
GET    /api/especialidades        - Listar todas
GET    /api/especialidades/{id}   - Buscar por ID
POST   /api/especialidades        - Crear nueva
PUT    /api/especialidades/{id}   - Actualizar
DELETE /api/especialidades/{id}   - Eliminar
```

#### Pacientes (requiere autenticación)
```
GET    /api/pacientes        - Listar todos
GET    /api/pacientes/{id}   - Buscar por ID
POST   /api/pacientes        - Crear nuevo
PUT    /api/pacientes/{id}   - Actualizar
DELETE /api/pacientes/{id}   - Eliminar
```

#### Citas (requiere autenticación)
```
GET    /api/citas        - Listar todas
GET    /api/citas/{id}   - Buscar por ID
POST   /api/citas        - Crear nueva
PUT    /api/citas/{id}   - Actualizar
DELETE /api/citas/{id}   - Eliminar
```

## ⚙️ Configuración e Instalación

### Prerrequisitos
- Node.js 18+
- NPM o Yarn
- Backend corriendo en `http://localhost:8080`

### Instalación
```bash
# Clonar el repositorio
git clone git@github.com:Ivanp2003/Examen_Caso3_Frontend.git
cd frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Configuración de Entorno
El frontend está configurado para funcionar con el backend en `http://localhost:8080`. Si necesitas cambiar la URL del backend, modifica `src/services/api.js`:

```javascript
const API_URL = 'http://localhost:8080/api'; // Cambiar esta línea
```

### Ejecución
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🔐 Flujo de Autenticación

### 1. Inicio de Sesión
- **URL**: `/login`
- **Credenciales por defecto**:
  - Email: `admin@sistema.com`
  - Password: `admin123`
- **Proceso**: El frontend envía credenciales al backend, recibe token JWT y datos del usuario, los guarda en localStorage y redirige al dashboard.

### 2. Sesión Activa
- **Token**: Almacenado en localStorage
- **Validación**: Cada petición incluye el token en header `Authorization: Bearer {token}`
- **Expiración**: Si el token expira o es inválido, redirige automáticamente a `/login`

### 3. Cierre de Sesión
- **Proceso**: Elimina token y datos del usuario de localStorage, redirige a `/login`

## 📊 Módulos del Sistema

### 1. Dashboard (`/dashboard`)
- **Función**: Panel principal con estadísticas en tiempo real
- **Características**:
  - Bienvenida personalizada
  - Resumen rápido con totales de cada módulo
  - Navegación rápida a todas las secciones
  - Botón de cierre de sesión

### 2. Especialidades (`/especialidades`)
- **Función**: CRUD completo de especialidades médicas
- **Campos**: Código, Nombre, Descripción
- **Operaciones**: Crear, Leer, Actualizar, Eliminar
- **Validaciones**: Código único, nombre requerido

### 3. Pacientes (`/pacientes`)
- **Función**: CRUD completo de pacientes
- **Campos**: Nombre, Apellido, Cédula, Fecha de Nacimiento, Género, Ciudad, Dirección, Teléfono, Email
- **Operaciones**: Crear, Leer, Actualizar, Eliminar
- **Validaciones**: Cédula única, email requerido, formato de fecha
- **Restricciones**: No se puede eliminar si tiene citas asociadas

### 4. Citas (`/citas`)
- **Función**: CRUD completo de citas médicas
- **Campos**: Código, Descripción, Paciente (select), Especialidad (select)
- **Operaciones**: Crear, Leer, Actualizar, Eliminar
- **Relaciones**: Paciente y Especialidad deben existir en la base de datos

## 🎨 Diseño y Experiencia de Usuario

### Paleta de Colores
- **Principal**: Azul `#2563eb`
- **Secundario**: Blanco `#ffffff`
- **Éxito**: Verde `#10b981`
- **Error**: Rojo `#ef4444`
- **Advertencia**: Amarillo `#f59e0b`

### Características de UX
- **Notificaciones internas**: Sistema de notificaciones no intrusivo
- **Indicadores de carga**: Spinners y estados de carga
- **Confirmaciones**: Diálogos de confirmación para operaciones destructivas
- **Mensajes de error**: Claros y específicos del backend
- **Diseño responsivo**: Adaptable a diferentes tamaños de pantalla

## 🔧 Características Técnicas

### Gestión de Estado
- **Autenticación**: localStorage
- **Notificaciones**: Context de React + Hook personalizado
- **Formularios**: Estado local por componente

### Manejo de Errores
- **Interceptor Axios**: Captura automática de errores 401/403
- **Notificaciones**: Mensajes específicos del backend
- **Validaciones**: Validación básica en frontend + validación completa en backend

### Optimizaciones
- **Lazy Loading**: Carga de datos bajo demanda
- **Caching**: Token JWT almacenado localmente
- **Timeout**: 10 segundos para evitar esperas infinitas

## 🚀 Despliegue

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
# Construir para producción
npm run build

# Previsualizar producción
npm run preview
```

### Variables de Entorno
Para producción, puedes configurar variables de entorno en un archivo `.env.production`:
```
VITE_API_URL=https://tu-backend.com/api
```

## 🔍 Depuración y Troubleshooting

### Problemas Comunes

#### 1. Error de CORS
- **Síntoma**: "Access-Control-Allow-Origin header is present on the requested resource"
- **Solución**: Asegúrate que el backend permita `http://localhost:5173`

#### 2. Error 403 Forbidden
- **Síntoma**: "Failed to load resource: the server responded with a status of 403"
- **Solución**: Verifica que el token JWT sea válido y no esté expirado

#### 3. Error 400 en Pacientes
- **Síntoma**: "Data too long for column 'email'"
- **Solución**: El email excede 50 caracteres, acorta el email o modifica la base de datos

#### 4. Error de Foreign Key
- **Síntoma**: "Cannot delete or update a parent row: a foreign key constraint fails"
- **Solución**: Elimina primero las citas asociadas al paciente

### Logs y Consola
- **Navegador**: F12 → Console para ver logs del frontend
- **Red**: F12 → Network para ver peticiones HTTP
- **Backend**: Consola del servidor Spring Boot

## 📝 Licencia
Este proyecto es parte de un trabajo académico para el Examen de Fin de Carrera.

## 🤝 Contribución
Desarrollado como parte del caso de estudio práctico para demostrar integración frontend-backend con tecnologías modernas.
