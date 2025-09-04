import mongoose from "mongoose";

//Funcion para conectar a la base de datos MOngoDB
export async function connectDB(uri) {
try {
    await mongoose.connect(uri);
    console.log("Conectado a la base de datos");
} catch (error) {
    console.error("Error de conexion a la base de datos:", error.menssage);
    throw error; // lanzamos el error para manejarlo en server.js
}
}