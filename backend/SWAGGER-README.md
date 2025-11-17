# Documentación Swagger - Groovia API

## 📚 Acceso a la documentación

Una vez que el servidor esté ejecutándose, puedes acceder a la documentación interactiva de Swagger en:

```
http://localhost:3001/api-docs
```

## 🚀 Inicio rápido

1. **Iniciar el servidor:**
   ```bash
   cd backend
   npm start
   ```
   
   O en modo desarrollo con nodemon:
   ```bash
   npm run dev
   ```

2. **Abrir Swagger UI:**
   - Abre tu navegador
   - Ve a `http://localhost:3001/api-docs`
   - ¡Listo! Verás toda la documentación interactiva de la API

## 🔧 Características de Swagger UI

### Explorar endpoints
- Todos los endpoints están organizados por categorías (tags):
  - **Autenticación**: Login, registro, logout
  - **Usuarios**: CRUD de usuarios
  - **Academias**: Gestión de academias
  - **Clases**: Gestión de clases de baile
  - **Eventos**: Gestión de eventos

### Probar endpoints
1. Haz clic en cualquier endpoint para expandirlo
2. Haz clic en el botón "Try it out"
3. Completa los parámetros necesarios
4. Haz clic en "Execute"
5. Verás la respuesta del servidor en tiempo real

### Autenticación
Para endpoints que requieren autenticación:
1. Primero, obtén un token usando `/api/auth/login` o `/api/auth/register`
2. Haz clic en el botón "Authorize" (candado) en la parte superior
3. Ingresa el token en el formato: `Bearer <tu-token>`
4. Ahora puedes probar los endpoints protegidos

## 📝 Schemas disponibles

Los siguientes schemas están documentados:
- **User**: Información de usuario
- **Academia**: Datos de academias de baile
- **Clase**: Información de clases
- **Evento**: Datos de eventos
- **Error**: Formato de respuestas de error

## 🛠️ Configuración

La configuración de Swagger se encuentra en:
```
backend/config/swagger.js
```

Puedes personalizar:
- Información de la API (título, descripción, versión)
- Servidores (desarrollo, producción)
- Esquemas de seguridad
- Schemas de datos

## 📄 Agregar documentación a nuevos endpoints

Para documentar un nuevo endpoint, agrega comentarios JSDoc antes de la definición de la ruta:

```javascript
/**
 * @swagger
 * /api/ruta:
 *   get:
 *     summary: Descripción breve
 *     tags: [Categoría]
 *     parameters:
 *       - in: query
 *         name: parametro
 *         schema:
 *           type: string
 *         description: Descripción del parámetro
 *     responses:
 *       200:
 *         description: Respuesta exitosa
 *       404:
 *         description: No encontrado
 */
router.get('/ruta', async (req, res) => {
  // Tu código aquí
});
```

## 🌐 URLs de la API

- **Desarrollo**: `http://localhost:3001`
- **Producción**: `https://api.groovia.com` (cuando esté disponible)

## 📞 Soporte

Para más información sobre Swagger/OpenAPI:
- [Documentación oficial de Swagger](https://swagger.io/docs/)
- [Especificación OpenAPI](https://swagger.io/specification/)
- [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc)
- [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express)

## 💡 Consejos

1. **Usa Swagger UI para pruebas rápidas** en lugar de Postman durante el desarrollo
2. **Mantén la documentación actualizada** cuando modifiques endpoints
3. **Comparte la URL de Swagger** con otros desarrolladores para facilitar la integración
4. **Exporta la especificación OpenAPI** desde Swagger UI para generar clientes automáticamente

---

¡Disfruta de la documentación interactiva de tu API! 🎉
