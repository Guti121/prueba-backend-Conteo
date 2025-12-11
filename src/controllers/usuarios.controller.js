import Usuario from "../models/Usuario.js";

// Crear usuario
export const crearUsuario = async (req, res, next) => {
  try {
    const usuario = await Usuario.create(req.body);
    res.status(201).json(usuario);
  } catch (error) {
    next(error);
  }
};

// Obtener todos los usuarios
export const obtenerUsuarios = async (req, res, next) => {
  const { page = 1, limit = 10 } = req.query;

  try {
    const usuarios = await Usuario.find()
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json(usuarios);
  } catch (error) {
    next(error);
  }
};

// Obtener por ID
export const obtenerUsuarioPorId = async (req, res, next) => {
  try {
    const usuario = await Usuario.findById(req.params.id);

    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(usuario);
  } catch (error) {
    next(error);
  }
};

// Actualizar usuario
export const actualizarUsuario = async (req, res, next) => {
  try {
    const usuario = await Usuario.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(usuario);
  } catch (error) {
    next(error);
  }
};

// Eliminar usuario
export const eliminarUsuario = async (req, res, next) => {
  try {
    const usuario = await Usuario.findByIdAndDelete(req.params.id);

    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json({ mensaje: "Usuario eliminado correctamente" });
  } catch (error) {
    next(error);
  }
};

// Buscar por ciudad
export const buscarPorCiudad = async (req, res, next) => {
  try {
    const { ciudad } = req.query;

    if (!ciudad) {
      return res.status(400).json({ error: "Debe enviar una ciudad" });
    }

    const usuarios = await Usuario.find({
      "direcciones.ciudad": ciudad
    });

    res.json(usuarios);
  } catch (error) {
    next(error);
  }
};
