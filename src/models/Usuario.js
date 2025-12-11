import mongoose from "mongoose";

const DireccionSchema = new mongoose.Schema({
  calle: { type: String, required: true },
  ciudad: { type: String, required: true },
  pais: { type: String, required: true },
  codigo_postal: { type: String, required: true }
});

const UsuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  edad: { type: Number, default: null },
  fecha_creacion: { type: Date, default: Date.now },
  direcciones: {
    type: [DireccionSchema],
    validate: {
      validator: (arr) => Array.isArray(arr),
      message: "El campo direcciones debe ser un array de objetos."
    }
  }
});

export default mongoose.model("Usuario", UsuarioSchema);
