// backend/config/firebase/admin.js
const admin = require('firebase-admin');

// Inicializar Firebase Admin con las credenciales del proyecto
// NOTA: En producción, usa variables de entorno y service account key
let adminApp;

try {
  adminApp = admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    projectId: 'groovia-14b3b'
  });
  console.log('✅ Firebase Admin inicializado correctamente');
} catch (error) {
  // Si ya está inicializado, usar la instancia existente
  if (error.code === 'app/duplicate-app') {
    adminApp = admin.app();
    console.log('✅ Usando instancia existente de Firebase Admin');
  } else {
    console.error('❌ Error al inicializar Firebase Admin:', error);
  }
}

module.exports = admin;
