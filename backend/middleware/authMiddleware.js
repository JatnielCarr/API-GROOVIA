// backend/middleware/authMiddleware.js
const admin = require('../config/firebase/admin');

/**
 * Middleware para verificar el token de autenticación de Firebase
 */
const verifyToken = async (req, res, next) => {
  try {
    // Obtener el token del header Authorization
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'No se proporcionó token de autenticación. Formato: Bearer <token>'
      });
    }

    // Extraer el token
    const token = authHeader.split('Bearer ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token de autenticación inválido'
      });
    }

    // Verificar el token con Firebase Admin
    const decodedToken = await admin.auth().verifyIdToken(token);
    
    // Agregar información del usuario al request
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
      role: decodedToken.role || 'user',
      emailVerified: decodedToken.email_verified
    };

    // Continuar con la siguiente función
    next();
  } catch (error) {
    console.error('Error verificando token:', error);
    
    if (error.code === 'auth/id-token-expired') {
      return res.status(401).json({
        success: false,
        message: 'El token ha expirado. Por favor, inicia sesión nuevamente'
      });
    }

    if (error.code === 'auth/argument-error') {
      return res.status(401).json({
        success: false,
        message: 'Token de autenticación inválido o malformado'
      });
    }

    return res.status(401).json({
      success: false,
      message: 'Token de autenticación inválido',
      error: error.message
    });
  }
};

/**
 * Middleware para verificar si el usuario tiene un rol específico
 */
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'No autenticado'
      });
    }

    const userRole = req.user.role;
    const allowedRoles = Array.isArray(roles) ? roles : [roles];

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: 'No tienes permisos para realizar esta acción',
        requiredRoles: allowedRoles,
        yourRole: userRole
      });
    }

    next();
  };
};

/**
 * Middleware opcional - Si hay token lo verifica, si no hay continúa
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      // No hay token, continuar sin autenticar
      req.user = null;
      return next();
    }

    const token = authHeader.split('Bearer ')[1];
    
    if (token) {
      try {
        const decodedToken = await admin.auth().verifyIdToken(token);
        req.user = {
          uid: decodedToken.uid,
          email: decodedToken.email,
          role: decodedToken.role || 'user',
          emailVerified: decodedToken.email_verified
        };
      } catch (error) {
        // Token inválido, continuar sin autenticar
        req.user = null;
      }
    }
    
    next();
  } catch (error) {
    // En caso de error, continuar sin autenticar
    req.user = null;
    next();
  }
};

module.exports = {
  verifyToken,
  requireRole,
  optionalAuth
};
