import express from "express";
import usuariosRoutes from "./routes/usuarios.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

// Body parser
app.use(express.json());

// Rutas
app.use("/usuarios", usuariosRoutes);

// Manejo de errores (SIEMPRE al final)
app.use(errorHandler);

export default app;
