// Script para verificar datos en Firebase
const { db } = require('../config/firebase/config');
const { collection, getDocs } = require('firebase/firestore');

async function verificarDatos() {
  console.log('🔍 Verificando datos en Firebase Firestore...\n');

  const colecciones = ['usuarios', 'academias', 'clases', 'eventos'];

  for (const col of colecciones) {
    try {
      const querySnapshot = await getDocs(collection(db, col));
      console.log(`📂 ${col.toUpperCase()}: ${querySnapshot.size} documentos`);
      
      if (querySnapshot.size > 0) {
        console.log('   Documentos encontrados:');
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          console.log(`   - ID: ${doc.id}`);
          if (data.email) console.log(`     Email: ${data.email}`);
          if (data.nombre) console.log(`     Nombre: ${data.nombre}`);
          if (data.displayName) console.log(`     Nombre: ${data.displayName}`);
          if (data.titulo) console.log(`     Título: ${data.titulo}`);
        });
      }
      console.log('');
    } catch (error) {
      console.error(`❌ Error leyendo ${col}:`, error.message);
    }
  }

  console.log('\n✅ Verificación completada');
  process.exit(0);
}

verificarDatos();
