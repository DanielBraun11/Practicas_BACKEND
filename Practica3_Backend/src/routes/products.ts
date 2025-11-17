import { Router } from "express";
import { getDb } from "../mongo";
import { Product } from "../types";
import { ObjectId } from "mongodb";
import { AuthRequest, verifyToken } from "../middleware/verifyToken";

const router = Router();

const productsCollection = () => getDb().collection<Product>("products");

router.get("/", async (req, res) => {
  try {
    const products = await productsCollection().find().toArray();
    res.status(200).json(products);
  } catch (err) {
    console.error("Error en GET /api/products:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/", verifyToken, async (req: AuthRequest, res) => {
  try {
    const { name, description, price, stock } = req.body as {
      name?: string;
      description?: string;
      price?: number;
      stock?: number;
    };

    if (!name || price === undefined || stock === undefined) {
      return res.status(400).json({
        message: "name, price y stock son obligatorios",
      });
    }

    if (typeof name !== "string") {
      return res.status(400).json({ message: "name debe ser string" });
    }

    if (typeof price !== "number" || price <= 0) {
      return res
        .status(400)
        .json({ message: "price debe ser un número > 0" });
    }

    if (
      typeof stock !== "number" ||
      stock < 0 ||
      !Number.isInteger(stock)
    ) {
      return res.status(400).json({
        message: "stock debe ser un número entero >= 0",
      });
    }

    const newProduct: Product = {
      name,
      description,
      price,
      stock,
      createdAt: new Date(),
    };

    const result = await productsCollection().insertOne(newProduct);

    const createdProduct = {
      ...newProduct,
      _id: result.insertedId,
    };

    res.status(201).json(createdProduct);
  } catch (err) {
    console.error("Error en POST /api/products:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
