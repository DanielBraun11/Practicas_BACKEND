import { Router } from "express";
import { getDb } from "../mongo";
import { Cart, Product } from "../types";
import { AuthRequest, verifyToken } from "../middleware/verifyToken";
import { ObjectId } from "mongodb";

const router = Router();

const cartsCollection = () => getDb().collection<Cart>("carts");
const productsCollection = () => getDb().collection<Product>("products");

router.get("/", verifyToken, async (req: AuthRequest, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Token inválido" });
    }

    const userObjectId = new ObjectId(userId);

    const cart = await cartsCollection().findOne({ userId: userObjectId });

    if (!cart) {
      return res.status(200).json({ items: [] });
    }

    return res.status(200).json(cart);

  } catch (err) {
    console.error("Error en GET /api/cart:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// PUT /api/cart/add (autenticado)
router.put("/add", verifyToken, async (req: AuthRequest, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Token inválido" });
    }

    const { productId, quantity } = req.body;

    if (!productId || quantity == null) {
      return res.status(400).json({ message: "productId y quantity son obligatorios" });
    }

    if (!ObjectId.isValid(productId)) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (typeof quantity !== "number" || quantity <= 0 || !Number.isInteger(quantity)) {
      return res.status(400).json({ message: "quantity debe ser un número entero > 0" });
    }

    const productObjectId = new ObjectId(productId);

    const product = await productsCollection().findOne({ _id: productObjectId });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const userObjectId = new ObjectId(userId);

    let cart = await cartsCollection().findOne({ userId: userObjectId });

    if (!cart) {
      if (quantity > product.stock) {
        return res.status(400).json({ message: "Insufficient stock" });
      }

      const newCart: Cart = {
        userId: userObjectId,
        items: [{ productId: productObjectId, quantity }]
      };

      const insertResult = await cartsCollection().insertOne(newCart);

      return res.status(200).json({ ...newCart, _id: insertResult.insertedId });
    }

    const items = [...cart.items];
    const index = items.findIndex(item => item.productId.equals(productObjectId));

    let newQuantity = quantity;

    if (index >= 0) {
      newQuantity = items[index].quantity + quantity;

      if (newQuantity > product.stock) {
        return res.status(400).json({ message: "Insufficient stock" });
      }

      items[index].quantity = newQuantity;

    } else {
      if (quantity > product.stock) {
        return res.status(400).json({ message: "Insufficient stock" });
      }

      items.push({ productId: productObjectId, quantity });
    }

    // Por si TS cree que cart._id puede ser undefined
    if (!cart._id) {
      return res.status(500).json({ message: "Cart ID missing" });
    }

    const updatedCart = await cartsCollection().findOneAndUpdate(
        { _id: cart._id },
        { $set: { items } },
        { returnDocument: "after" }
      );
      
      if (!updatedCart) {
        return res.status(500).json({ message: "Error updating cart" });
      }
      
      return res.status(200).json(updatedCart);
      

  } catch (err) {
    console.error("Error en PUT /api/cart/add:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
