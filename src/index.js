//importamos express y todos los modulos necesarios
const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

//creamos una instancia de express
const app = express();
//activamos json para que el servidor pueda interpretar los datos del cliente
app.use(express.json());

//Inyectamos las vistas
app.use(express.static(path.join(__dirname, "views")));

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

//RUTAS PARA EL CRUD
app.get("/celulares", async (req, res) => {
  try {
    const [phones] = await conection.query("SELECT * FROM celular");
    res.json(phones);
  } catch (error) {
    console.error("Error al renderizar la página:", error);
    res.status(500).json({ menssage: "Error al obtener los celulares" });
  }
});
app.get("/celulares/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [phone] = await conection.query(
      "SELECT * FROM celular WHERE idCelular = ?",
      [id],
    );
    res.json(phone);
  } catch (error) {
    console.error("Error al buscar celular por id:", error);
    res.status(500).json({ menssage: "Error al obtener un celular por id" });
  }
});

app.post("/celulares", async (req, res) => {
  try {
    const { marca, modelo, precio, foto, descripcion } = req.body;
    const [result] = await conection.query(
      "INSERT INTO celular (marca , modelo, precio, foto , descripcion) VALUES (?,?,?,?,?)",
      [marca, modelo, precio, foto, descripcion],
    );
    console.log(result);
    res.json({
      mesage: "Celular agregado correctamente",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error al agregar un nuevo celular:", error);
    res.status(500).json({ menssage: "Error al agregar el celular" });
  }
});
app.put("/celulares/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { marca, modelo, precio, foto, descripcion } = req.body;
    const [result] = await conection.query(
      `
      UPDATE celular
      SET
        marca = ?,
        modelo = ?,
        precio = ?,
        foto = ?,
        descripcion = ?
      WHERE idcelular = ?
      `,
      [marca, modelo, precio, foto, descripcion, id],
    );
    res.json({ mesage: "Celular actualizado correctamente" });
  } catch (error) {
    console.error("Error al actualizar el celuar: ", error);
    res.status(500).json({
      mensaje: "Error al actualizar",
    });
  }
});

app.delete("/celulares/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const [result] = await conection.query(
      "DELETE FROM celular WHERE idcelular = ?",
      [id],
    );
    res.json({ mesage: "Celular eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar un celular: ", error);
    res.status(500).json({
      mesage: "Error al eliminar el celular",
    });
  }
});

// CREAMOS EL SERVIDOR
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://${HOST}:${PORT}`);
  console.log("   Abre tu navegador en esa dirección");
});
