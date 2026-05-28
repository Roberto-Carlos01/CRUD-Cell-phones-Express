//importamos express y todos los modulos necesarios
const express = require("express");
const mysql = require("mysql2/promise");

//creamos una instancia de express
const app = express();
//activamos json para que el servidor pueda interpretar los datos del cliente
app.use(express.json());
//configuramos el puerto
const PORT = 3002;
const HOST = "localhost";
//CONEXION CON LA BD
const conection = mysql.createPool({
  host: HOST,
  user: "root", // ← usuario de MySQL (normalmente root)
  password: "", // ← contraseña de MySQL
  database: "tienda_celulares", // ← Nombre exacto la base de datos
  waitForConnections: true,
  maxIdle: 10, // recomendado (mysql2)
  idleTimeout: 60000, // 60 segundos (recomendado)
  queueLimit: 0, // 0 = sin límite de cola
  connectionLimit: 10, // Máximo de conexiones simultáneas
  queueLimit: 0,
});

//PRUEBA DE LA CONEXION CON LA BD
// =============================================
// PRUEBA DE CONEXIÓN A LA BASE DE DATOS
// =============================================
async function testConnection() {
  try {
    const [rows] = await conection.query("SELECT 1 AS conexion_exitosa");
    console.log("✅ Conexión a MySQL exitosa!", rows);

    // Opcional: ver si la tabla existe
    const [tables] = await conection.query('SHOW TABLES LIKE "celular"');
    if (tables.length > 0) {
      console.log('✅ La tabla "celular" existe en la base de datos');
    } else {
      console.log('⚠️  La tabla "celular" NO existe. Créala primero.');
    }
  } catch (error) {
    console.error("❌ Error al conectar con MySQL:");
    console.error(error.message);
    console.error("\nPosibles causas:");
    console.error("- XAMPP no está encendido");
    console.error("- MySQL no está corriendo");
    console.error('- La base de datos "bdcontacto" no existe');
    console.error("- Usuario o contraseña incorrectos");
    process.exit(1); // Detener la app si no hay conexión
  }
}

// Ejecutamos la prueba
testConnection();

// CREAMOS EL SERVIDOR
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://${HOST}:${PORT}`);
  console.log("   Abre tu navegador en esa dirección");
});
