import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";

// Conectar a MongoDB
connectDB();

// Puerto
const PORT = process.env.PORT || 3000;

// Levantar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
