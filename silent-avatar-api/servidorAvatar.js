import express from "express";
import path from "path";

const app = express();
const PORT = process.env.PORT || 3000;

// Servir archivos estáticos de la carpeta public
app.use(express.static(path.join(process.cwd(), "public")));

// Opcional: Ruta API dedicada para el avatar
app.get("/api/avatar", (req, res) => {
  res.sendFile(path.join(process.cwd(), "public/rig/avatar.glb"));
});

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor corriendo ✅");
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
