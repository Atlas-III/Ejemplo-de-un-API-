import dotenv from 'dotenv';
import App from './app.js';
import { connectDB } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 4000;

//Iniciar servidor y manejar excepciones de conexion a BD
(async () =>{
    try {
        await connectDB(process.env.MONGODB_URI);
        App.listen(PORT, () => console.log("Servidor corriendo en http://localhost:" + PORT));
    } catch (error) {
        console.error("Error al inciar el servidor:", error.message);
        process.exit(1); // detiene la aplicacion si ocurre un error grave
    }
})();