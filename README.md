# 💃 Groovia - Red Social de Baile

**Groovia** es una plataforma social para bailarines, academias de baile y eventos de baile. Conecta instructores, estudiantes y entusiastas del baile en una comunidad vibrante.

## 🚀 Stack Tecnológico

### Backend
- **Node.js** + **Express.js** - API REST
- **Firebase Authentication** - Autenticación de usuarios
- **Cloud Firestore** - Base de datos NoSQL
- **Swagger UI** - Documentación interactiva de API
- **Firebase Admin SDK** - Verificación de tokens server-side

### Frontend
- **Next.js 14** - Framework React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos

## 📁 Estructura del Proyecto

```
Groovia/
├── backend/                 # API REST con Express
│   ├── api/
│   │   └── routes/         # Rutas de la API
│   │       ├── auth.js     # Autenticación
│   │       ├── users.js    # Usuarios
│   │       ├── academias.js # Academias
│   │       ├── clases.js   # Clases de baile
│   │       └── eventos.js  # Eventos
│   ├── config/
│   │   ├── firebase/       # Configuración de Firebase
│   │   └── swagger.js      # Configuración de Swagger
│   ├── middleware/
│   │   └── authMiddleware.js # Middleware de autenticación
│   ├── database/
│   │   └── userService.js  # Servicios de usuario
│   ├── scripts/
│   │   ├── checkData.js    # Verificar datos en Firestore
│   │   └── createTestUsers.js # Crear usuarios de prueba
│   └── server.js           # Punto de entrada del servidor
├── frontend/               # Aplicación Next.js
│   └── app/
├── data/                   # Datos de ejemplo
└── scripts/                # Scripts de utilidad
```

## 🔧 Instalación y Configuración

### Prerrequisitos
- Node.js 16+ 
- npm o yarn
- Cuenta de Firebase

### 1. Clonar el repositorio
```bash
git clone https://github.com/VaneSolis/Groovia.git
cd Groovia
```

### 2. Configurar Backend

```bash
cd backend
npm install
```

**Configurar Firebase:**
1. Copia `config.example.js` a `config.js`
2. Agrega tus credenciales de Firebase en `config/firebase/config.js`

### 3. Configurar Frontend

```bash
cd frontend
npm install
```

## 🚀 Ejecutar el Proyecto

### Backend (Puerto 3001)
```bash
cd backend
npm start          # Producción
# o
npm run dev        # Desarrollo con nodemon
```

### Frontend (Puerto 3000)
```bash
cd frontend
npm run dev
```

## 📚 Documentación de la API

Una vez que el backend esté ejecutándose, accede a la documentación interactiva de Swagger:

**🔗 [http://localhost:3001/api-docs](http://localhost:3001/api-docs)**

### Endpoints Principales

#### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión (devuelve token)
- `POST /api/auth/logout` - Cerrar sesión

#### Usuarios
- `GET /api/users` - Listar usuarios
- `GET /api/users/:id` - Obtener usuario
- `PUT /api/users/:id` - Actualizar usuario (requiere auth)
- `DELETE /api/users/:id` - Eliminar usuario (requiere auth)

#### Academias
- `GET /api/academias` - Listar academias
- `GET /api/academias/:id` - Obtener academia
- `POST /api/academias` - Crear academia (requiere auth)
- `PUT /api/academias/:id` - Actualizar academia (requiere auth)
- `DELETE /api/academias/:id` - Eliminar academia (requiere auth + rol)

#### Clases
- `GET /api/clases` - Listar clases
- `GET /api/clases/:id` - Obtener clase
- `POST /api/clases` - Crear clase (requiere auth)
- `PUT /api/clases/:id` - Actualizar clase (requiere auth)
- `DELETE /api/clases/:id` - Eliminar clase (requiere auth + rol)

#### Eventos
- `GET /api/eventos` - Listar eventos
- `GET /api/eventos/:id` - Obtener evento
- `POST /api/eventos` - Crear evento (requiere auth)
- `PUT /api/eventos/:id` - Actualizar evento (requiere auth)
- `DELETE /api/eventos/:id` - Eliminar evento (requiere auth + rol)

## 🔐 Autenticación

### Obtener Token

1. **Registrar usuario:**
```bash
POST /api/auth/register
{
  "email": "usuario@groovia.com",
  "password": "password123",
  "displayName": "Tu Nombre"
}
```

2. **La respuesta incluye el token:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJSUzI1NiIsImtpZCI6...",
  "user": { ... }
}
```

### Usar Token en Swagger

1. Copia el token de la respuesta
2. Click en el botón **"Authorize" 🔓**
3. Ingresa: `Bearer <tu-token>`
4. Click "Authorize"
5. Ahora puedes usar endpoints protegidos

### Usar Token en Postman/curl

```bash
curl -X POST http://localhost:3001/api/academias \
  -H "Authorization: Bearer <tu-token>" \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Mi Academia", ...}'
```

## 👥 Roles de Usuario

- **user** - Usuario regular (puede crear contenido)
- **instructor** - Instructor (puede crear y editar clases/academias)
- **admin** - Administrador (acceso completo, puede eliminar)

## 🛠️ Scripts Útiles

### Verificar datos en Firestore
```bash
cd backend
node scripts/checkData.js
```

### Crear usuarios de prueba
```bash
cd backend
node scripts/createTestUsers.js
```

## 📖 Documentación Adicional

- [Swagger README](backend/SWAGGER-README.md) - Guía de uso de Swagger
- [Autenticación README](backend/AUTENTICACION-README.md) - Guía de autenticación
- [Estructura README](README-ESTRUCTURA.md) - Estructura detallada del proyecto
- [API README](API-README.md) - Documentación de la API

## 🔥 Configuración de Firebase

El proyecto usa:
- **Firebase Authentication** para login/registro
- **Cloud Firestore** para almacenamiento de datos
- **Firebase Admin SDK** para verificación de tokens

## 🐛 Solución de Problemas

### Puerto 3001 en uso
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3001 | xargs kill -9
```

### Error de módulos
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

MIT

## 👨‍💻 Autor

**Vanessa Solís** - [VaneSolis](https://github.com/VaneSolis)

## 🎉 Agradecimientos

- Firebase por la infraestructura
- Swagger UI por la documentación interactiva
- La comunidad de bailarines

---

💃 **¡Hecho con amor y ritmo!** 🕺
