# 🔐 Autenticación con Firebase - Groovia API

## Descripción

El sistema de autenticación utiliza **Firebase Authentication** con tokens JWT (JSON Web Tokens). Los endpoints protegidos requieren un token válido en el header `Authorization`.

## 🚀 Cómo obtener un token

### 1. Registrar un nuevo usuario

```bash
POST http://localhost:3001/api/auth/register
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "password123",
  "displayName": "Juan Pérez"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "user": {
    "uid": "abc123...",
    "email": "usuario@example.com",
    "displayName": "Juan Pérez",
    ...
  }
}
```

### 2. Iniciar sesión

```bash
POST http://localhost:3001/api/auth/login
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "password123"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "user": {
    "uid": "abc123...",
    "email": "usuario@example.com",
    ...
  }
}
```

### 3. Obtener el token (desde el cliente)

En tu aplicación frontend, después del login o registro, obtén el token así:

```javascript
import { getAuth } from 'firebase/auth';

const auth = getAuth();
const user = auth.currentUser;

if (user) {
  const token = await user.getIdToken();
  console.log('Token:', token);
}
```

## 🔒 Usar el token en Swagger

1. **Haz login** primero usando `/api/auth/login`
2. **Copia el token** que obtienes del cliente (ver paso anterior)
3. **Haz clic en el botón "Authorize"** 🔓 en la parte superior de Swagger
4. **Ingresa:** `Bearer <tu-token-aqui>`
5. **Haz clic en "Authorize"**
6. Ahora puedes probar los endpoints protegidos

## 🛡️ Endpoints protegidos

### Requieren autenticación (cualquier usuario):
- ✅ `POST /api/academias` - Crear academia
- ✅ `PUT /api/academias/:id` - Actualizar academia
- ✅ `POST /api/clases` - Crear clase
- ✅ `PUT /api/clases/:id` - Actualizar clase
- ✅ `POST /api/eventos` - Crear evento
- ✅ `PUT /api/eventos/:id` - Actualizar evento

### Requieren rol específico (admin o instructor):
- 🔐 `DELETE /api/academias/:id` - Eliminar academia
- 🔐 `DELETE /api/clases/:id` - Eliminar clase
- 🔐 `DELETE /api/eventos/:id` - Eliminar evento

### Endpoints públicos (no requieren autenticación):
- 🌐 `GET /api/academias` - Listar academias
- 🌐 `GET /api/academias/:id` - Ver academia
- 🌐 `GET /api/clases` - Listar clases
- 🌐 `GET /api/clases/:id` - Ver clase
- 🌐 `GET /api/eventos` - Listar eventos
- 🌐 `GET /api/eventos/:id` - Ver evento

## 📝 Formato del header Authorization

```
Authorization: Bearer eyJhbGciOiJSUzI1NiIsImtpZCI6IjFkYz...
```

**Importante:** Debe incluir la palabra `Bearer` seguida de un espacio y luego el token.

## ⚠️ Códigos de error

| Código | Descripción |
|--------|-------------|
| `401` | No autenticado - Token ausente o inválido |
| `403` | No autorizado - No tienes permisos para esta acción |
| `400` | Solicitud incorrecta - Datos inválidos |
| `500` | Error del servidor |

## 🧪 Ejemplo completo con curl

```bash
# 1. Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"usuario@example.com","password":"password123"}'

# 2. Usar el token (reemplaza YOUR_TOKEN con el token obtenido)
curl -X POST http://localhost:3001/api/academias \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "nombre": "Mi Academia",
    "descripcion": "Academia de baile",
    "direccion": {
      "calle": "Calle Principal 123",
      "ciudad": "Madrid",
      "codigoPostal": "28001",
      "pais": "España"
    }
  }'
```

## 🔧 Roles de usuario

Los usuarios pueden tener uno de estos roles:

- **user** (predeterminado): Puede crear y editar sus propios recursos
- **instructor**: Puede crear/editar/eliminar clases y eventos
- **admin**: Acceso completo a todos los recursos

Los roles se asignan en Firebase Authentication como custom claims.

## 📚 Más información

- [Documentación de Firebase Auth](https://firebase.google.com/docs/auth)
- [Verificar tokens ID](https://firebase.google.com/docs/auth/admin/verify-id-tokens)
- [Custom Claims](https://firebase.google.com/docs/auth/admin/custom-claims)

---

¿Preguntas? Revisa el código en `backend/middleware/authMiddleware.js`
