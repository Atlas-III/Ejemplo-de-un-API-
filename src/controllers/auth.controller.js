import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

//Registrar usuario
export async function register(req, res) {
    try {
        const { username, email, password } = req.body;

        //Verificar si el email ya esta registrado
        const exists = await User.findOne({ email });
        if (exists) return res.status(409).json({ error: "El email ya esta registrado" });

        //Encriptar la contraseña antes de guardar
        const hash = await bcrypt.hash(password, 10);

        //Crear nuevo usuario en la BD
        const user = await User.create({ username, email, password: hash });

        //Respuesta exitosa
        return res.status(201).json({ message: "Usuario registrado exitosamente", user});
    }catch (error) {
        console.error("Error en el registro:", error.message);
        return res.status(500).json({ error: "error en el servidor" });
    }
}

//Inicar sesion
export async function login(req, res) {
    try {
        const { email, password } = req.body;

        //Buscar usuarios por email
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ error: "Credenciasles invalidas" });

        //Comparar contraseñas
        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return res.status(404).json({ error: "Credenciales invalidas" });

        //Generar token JWT
        const token = jwt.sign({ id: user._id}, process.env.JWT_SECRET, { expiresIn: "2h" });

        //Respuesta exitosas
        return res.json({ message: "Autenticacion exitosa", token });
    } catch (error) {
        console.error("Error en el login:", error.message);
        return res.status(500).json({ error: "Error en el servidor" });
    }
}