import { Router } from "express";
import { connectMongoDB, getDb } from "../mongo";
import { User, JwtPayload } from "../types";
import { ObjectId } from "mongodb";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const router = Router();
const SECRET = process.env.SECRET;

const usersCollection = () => getDb().collection<User>("users");

const isValidEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

router.get("/", async (req, res) => {
  res.send("Ruta /api/auth funcionando");
});

router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body as {
      username?: string;
      email?: string;
      password?: string;
    };

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "username, email y password son obligatorios" });
    }

    if (typeof username !== "string" || typeof email !== "string" || typeof password !== "string") {
      return res
        .status(400)
        .json({ message: "username, email y password deben ser strings" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Email no válido" });
    }

    const users = usersCollection();

    const existingUser = await users.findOne({
      $or: [{ username }, { email }],
    });

    if (existingUser) {
      return res
        .status(409)
        .json({ message: "Usuario o email ya registrado" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser: User = {
      username,
      email,
      passwordHash,
      createdAt: new Date(),
    };

    const result = await users.insertOne(newUser);

    res.status(201).json({ message: "User created", userId: result.insertedId });
  } catch (err) {
    console.error("Error en /api/auth/register:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "email y password son obligatorios" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Email no válido" });
    }

    const users = usersCollection();
    const user = await users.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const validPass = await bcrypt.compare(password, user.passwordHash);
    if (!validPass) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const payload: JwtPayload = {
      id: (user._id as ObjectId).toString(),
      email: user.email,
    };

    const token = jwt.sign(payload, SECRET as string, { expiresIn: "1h" });

    res.status(200).json({ token });
  } catch (err) {
    console.error("Error en /api/auth/login:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
