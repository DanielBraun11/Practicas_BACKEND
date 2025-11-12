import { Router } from "express";
import { getDb } from "./mongo";
import { ObjectId } from "mongodb";

const router = Router();
const coleccion = () => getDb().collection("Libros");

router.get("/", async (req, res) => {
  try {
    const libros = await coleccion().find().toArray();
    res.json(libros);
  } catch (err) {
    res.status(404).json(err);
  }
});

router.get("/:id", async (req, res) => {
  const idDelParametro = req.params.id;
  if (idDelParametro.length == 24) {
    const libroencontrado = await coleccion().findOne({
      _id: new ObjectId(idDelParametro),
    });
    libroencontrado
      ? res.json(libroencontrado)
      : res.status(404).json({ message: "Libro con dicho id no existe" });
  } else {
    res
      .status(404)
      .json({ message: "Id de diferente longitud a 24 caracteres" });
  }
});

router.post(`/`, async (req, res) => {
  try {
    const newTitle = req.body?.title;
    const newAuthor = req.body?.author;
    const newPages = req.body?.pages;
    if (
    
      newTitle &&
      newAuthor &&
      newPages &&
      typeof newTitle === "string" &&
      typeof newAuthor === "string" && 
      typeof newPages === "number"

    ) {

      const now = new Date().toISOString();
      const newBoock = {
        title: newTitle,
        author: newAuthor,
        pages: newPages,
        createdAt: now,
        updatedAt: now,
      };

      const result = await coleccion().insertOne(req.body);
      const idMongo = result.insertedId;
      const libroCreado = await coleccion().findOne({ _id: idMongo });
      res.status(201).json(libroCreado);
    } else {
      res.status(400).json({ message: "Invalid input body" });
    }
  } catch (err) {
    res.status(400).json(err);
  }
});

router.put("/:id", async (req, res) => {
  try {
    const result = await coleccion().updateOne(
      { _id: new ObjectId(req.params?.id) },
      { $set: req.body }
    );
    res.json(result);
  } catch (err) {
    res.status(404).json(err);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const result = await coleccion().deleteOne({
      _id: new ObjectId(req.params?.id),
    });
    res.json({ result });
  } catch (err) {
    res.status(404).json(err);
  }
});


export default router;