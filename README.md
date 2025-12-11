Prueba Técnica Backend con Node.js, Express y MongoDB 
Asignada por: Don Santiago

Este proyecto fue asignado para mí, Andrés Felipe Gutiérrez, con el fin de demostrar mis capacidades en el rol de Desarrollador Backend Junior.

El objetivo es construir una API REST utilizando Node.js, Express, MongoDB y Mongoose, aplicando buenas prácticas como:

Arquitectura por capas

Uso de controladores

Middlewares

Manejo centralizado de errores

Validaciones


La estructura que implementé está basada en el patrón Modelo – Vista – Controlador (MVC), aunque en APIs REST el equivalente sería:

Modelos (Models)

Controladores (Controllers)

Rutas (Routes)

Middlewares

Configuraciones globales

Elegi esta arquitectura porque genera una percepción de mayor orden,hace el proyecto más escalable,facilita el mantenimiento,permite separar responsabilidades


Instalación y Ejecución
1 Clonar el repositorio
git clone https://github.com/tu-usuario/prueba-backend.git
cd prueba-backend

2 Instalar dependencias
npm install

3 Crear archivo .env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/prueba_backend

4 Ejecutar en modo desarrollo
npm run dev

5 Ejecutar en modo producción
npm start


Al iniciar deberías ver:

MongoDB conectado
Servidor corriendo en http://localhost:3000

Modelo de Datos: Usuario
{
  nombre: String (requerido),
  email: String (único y requerido),
  edad: Number (opcional),
  fecha_creacion: Date (default: Date.now),
  direcciones: [
      {
        calle: String,
        ciudad: String,
        pais: String,
        codigo_postal: String
      }
  ]
}


Enpoints /usuarios =>
"/"crear y obtener usuarios
"/:id" obtener, actualizar, delete usuario
"/buscar/ciudad" obtener ruta

Recomendación de flujo:

POST crear usuario

GET obtener todos

GET obtener por ID

PUT actualizar

DELETE eliminar

GET buscar por ciudad


Autor

Andrés Felipe Gutiérrez Roman
Desarrollador Backend Junior
GitHub: https://github.com/Guti121
Correo: gutierrez.roman.cop@gmail.com