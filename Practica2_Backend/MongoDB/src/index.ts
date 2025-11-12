console.log("Cargando variables de entorno...");

import express from "express";
import {connectMongoDB} from "./mongo";
import routerLibro from "./routes";
import dotenv from "dotenv";


dotenv.config();

console.log(process.env.USER_MONGO);
connectMongoDB();
console.log("Conexión con MongoDB establecida");
const app = express();
app.use(express.json());
app.use("/api/Books", routerLibro);
app.listen(3000, () => console.log("La API ha comenzado"));
