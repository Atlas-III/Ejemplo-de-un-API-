import express from 'express';
import authRoutes from './routes/auth.routes.js';

const App = express();

//MiddLewares
App.use(express.json());

//rutas principales
App.use("/api/auth", authRoutes); //las rutas de autentificacion

//Ruta de prueba
App.get("/", (req, res) => {
    res.send("API funcionando conrrectamente");
});

export default App;