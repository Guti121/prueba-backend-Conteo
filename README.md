# Prueba Técnica Backend con Node.js, Express y MongoDB  
**Asignada por: Don Santiago**

Este proyecto fue asignado para mí, **Andrés Felipe Gutiérrez**, con el fin de demostrar mis capacidades en el rol de **Desarrollador Backend Junior**.

El objetivo es construir una **API REST** utilizando **Node.js**, **Express**, **MongoDB** y **Mongoose**, aplicando buenas prácticas como:

- Arquitectura por capas  
- Uso de controladores  
- Middlewares  
- Manejo centralizado de errores  
- Validaciones  

---

## Arquitectura del Proyecto 

La estructura implementada está basada en el patrón **Modelo – Vista – Controlador (MVC)**, aunque en una API REST el equivalente es:

- **Models**  
- **Controllers**  
- **Routes**  
- **Middlewares**  
- **Configuraciones globales**

Elegí esta arquitectura porque:

 Genera mayor orden  
 Es escalable  
 Facilita mantenimiento  
 Separa responsabilidades  
 Es estándar en la industria  

---

# Instalación y Ejecución

## 1️ Clonar el repositorio

git clone https://github.com/Guti121/prueba-backend-Conteo.git
cd prueba-backend-Conteo

2️ Instalar dependencias
npm install

3️ Crear archivo .env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/prueba_backend

4️ Ejecutar en modo desarrollo
npm run dev

5️ Ejecutar en modo producción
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

Endpoints

Base URL:

/usuarios

Crear usuario

POST /usuarios

Obtener todos

GET /usuarios

Obtener por ID

GET /usuarios/:id

Actualizar usuario

PUT /usuarios/:id

Eliminar usuario

DELETE /usuarios/:id

Buscar usuarios por ciudad

GET /usuarios/buscar/ciudad?ciudad=Medellin

Recomendación de flujo para pruebas

POST crear usuario

GET obtener todos

GET obtener por ID

PUT actualizar

DELETE eliminar

GET buscar por ciudad

👨‍💻 Autor

Andrés Felipe Gutiérrez Roman
Desarrollador Backend Junior

GitHub: https://github.com/Guti121

Correo: gutierrez.roman.cop@gmail.comX
