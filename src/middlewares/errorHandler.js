export const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);

  // Errores de MongoDB (duplicados)
  if (err.code === 11000) {
    return res.status(400).json({
      error: "El email ya esta registrado"
    });
  }

  res.status(500).json({
    error: err.message || "Error interno del servidor"
  });
};
