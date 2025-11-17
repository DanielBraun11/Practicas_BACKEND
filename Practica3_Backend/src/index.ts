import express, { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import { connectMongoDB } from "./mongo";
import authRoutes from "./routes/auth";
import productsRoutes from "./routes/products";
import cartRoutes from "./routes/cart";

dotenv.config();

const app = express();

app.use(express.json());

app.use(
  (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    if (err instanceof SyntaxError && "body" in err) {
      return res.status(400).json({ message: "Invalid JSON body" });
    }
    next(err);
  }
);

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/cart", cartRoutes);

// Ruta no existente → 404
app.use((req: Request, res: Response) => {
  res.status(404).json({ message: "Not found" });
});

// Middleware de errores genérico
app.use(
  (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    console.error("Error no controlado:", err);
    res.status(500).json({ message: "Internal server error" });
  }
);

// Conexión BBDD + arranque servidor
connectMongoDB().then(() => {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () =>
    console.log(`API escuchando en puerto ${PORT}`)
  );
});
