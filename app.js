// Importamos las librerías necesarias
const express = require("express");
const cors = require("cors");

// Creamos la aplicación de Express
const app = express();

// Middleware para permitir peticiones desde otros clientes
app.use(cors());

// Middleware para recibir datos en formato JSON
app.use(express.json());

// Arreglo temporal para guardar usuarios registrados
let usuarios = [];

// Ruta principal para verificar que la API está funcionando
app.get("/", (req, res) => {
  res.send("API de Registro e Inicio de Sesión funcionando correctamente");
});

// Endpoint para registrar usuarios
app.post("/api/register", (req, res) => {
  const { username, password } = req.body;

  // Validamos que lleguen los datos obligatorios
  if (!username || !password) {
    return res.status(400).json({
      status: "error",
      message: "Faltan datos: usuario o contraseña"
    });
  }

  // Verificamos si el usuario ya existe
  const existe = usuarios.find((u) => u.username === username);

  if (existe) {
    return res.status(400).json({
      status: "error",
      message: "El usuario ya se encuentra registrado"
    });
  }

  // Guardamos el nuevo usuario
  usuarios.push({ username, password });

  res.status(201).json({
    status: "success",
    message: "Usuario registrado correctamente"
  });
});

// Endpoint para iniciar sesión
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  // Validamos que lleguen usuario y contraseña
  if (!username || !password) {
    return res.status(400).json({
      status: "error",
      message: "Debe ingresar usuario y contraseña"
    });
  }

  // Buscamos si existe un usuario con esas credenciales
  const usuario = usuarios.find(
    (u) => u.username === username && u.password === password
  );

  if (usuario) {
    return res.status(200).json({
      status: "success",
      message: "Autenticación satisfactoria"
    });
  } else {
    return res.status(401).json({
      status: "error",
      message: "Error en la autenticación"
    });
  }
});

// Endpoint para consultar usuarios registrados
app.get("/api/usuarios", (req, res) => {
  res.json({
    status: "success",
    usuarios: usuarios
  });
});

// Puerto del servidor
const PORT = 4000;

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});