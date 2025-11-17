// Script para crear usuario de prueba en Firebase
const { registerWithEmail } = require('./config/firebase/auth');
const { createUserDocument } = require('./database/userService');

async function crearUsuarioPrueba() {
  console.log('🔧 Creando usuario de prueba...\n');

  const usuarios = [
    {
      email: 'vane@groovia.com',
      password: 'groovia123',
      displayName: 'Vanessa Solís',
      phone: '+52 999 123 4567',
      birthDate: '2000-03-10',
      danceLevel: 'Avanzado',
      role: 'instructor'
    },
    {
      email: 'usuario@groovia.com',
      password: 'groovia123',
      displayName: 'Usuario Demo',
      phone: '+52 999 765 4321',
      birthDate: '1995-05-15',
      danceLevel: 'Intermedio',
      role: 'user'
    },
    {
      email: 'admin@groovia.com',
      password: 'groovia123',
      displayName: 'Admin Groovia',
      phone: '+52 999 111 2222',
      birthDate: '1990-01-01',
      danceLevel: 'Profesional',
      role: 'admin'
    }
  ];

  for (const userData of usuarios) {
    try {
      console.log(`📧 Registrando: ${userData.email}...`);
      
      const { user, error } = await registerWithEmail(
        userData.email,
        userData.password,
        userData.displayName
      );

      if (error) {
        console.error(`❌ Error: ${error}`);
        continue;
      }

      // Crear documento de usuario en Firestore
      const userDoc = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        phone: userData.phone,
        birthDate: userData.birthDate,
        danceLevel: userData.danceLevel,
        role: userData.role,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      await createUserDocument(user.uid, userDoc);

      console.log(`✅ Usuario creado exitosamente:`);
      console.log(`   Email: ${userData.email}`);
      console.log(`   Password: ${userData.password}`);
      console.log(`   Role: ${userData.role}`);
      console.log(`   UID: ${user.uid}\n`);

    } catch (error) {
      console.error(`❌ Error creando usuario ${userData.email}:`, error.message);
    }
  }

  console.log('\n✨ Proceso completado!\n');
  console.log('📝 Credenciales de prueba:');
  console.log('─────────────────────────────────────────');
  usuarios.forEach(u => {
    console.log(`${u.role.toUpperCase().padEnd(12)} | ${u.email.padEnd(25)} | ${u.password}`);
  });
  console.log('─────────────────────────────────────────\n');

  process.exit(0);
}

crearUsuarioPrueba();
