"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const mongo_1 = require("./mongo");
const mongodb_1 = require("mongodb");
const router = (0, express_1.Router)();
const coleccion = () => (0, mongo_1.getDb)().collection("Libros");
router.get("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const libros = yield coleccion().find().toArray();
        res.json(libros);
    }
    catch (err) {
        res.status(404).json(err);
    }
}));
router.get("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const idDelParametro = req.params.id;
    if (idDelParametro.length == 24) {
        const libroencontrado = yield coleccion().findOne({
            _id: new mongodb_1.ObjectId(idDelParametro),
        });
        libroencontrado
            ? res.json(libroencontrado)
            : res.status(404).json({ message: "Libro con dicho id no existe" });
    }
    else {
        res
            .status(404)
            .json({ message: "Id de diferente longitud a 24 caracteres" });
    }
}));
router.post(`/`, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    try {
        const newTitle = (_a = req.body) === null || _a === void 0 ? void 0 : _a.title;
        const newAuthor = (_b = req.body) === null || _b === void 0 ? void 0 : _b.author;
        const newPages = (_c = req.body) === null || _c === void 0 ? void 0 : _c.pages;
        if (newTitle &&
            newAuthor &&
            newPages &&
            typeof newTitle === "string" &&
            typeof newAuthor === "string" &&
            typeof newPages === "number") {
            const now = new Date().toISOString();
            const newBoock = {
                title: newTitle,
                author: newAuthor,
                pages: newPages,
                createdAt: now,
                updatedAt: now,
            };
            const result = yield coleccion().insertOne(req.body);
            const idMongo = result.insertedId;
            const libroCreado = yield coleccion().findOne({ _id: idMongo });
            res.status(201).json(libroCreado);
        }
        else {
            res.status(400).json({ message: "Invalid input body" });
        }
    }
    catch (err) {
        res.status(400).json(err);
    }
}));
router.put("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const result = yield coleccion().updateOne({ _id: new mongodb_1.ObjectId((_a = req.params) === null || _a === void 0 ? void 0 : _a.id) }, { $set: req.body });
        res.json(result);
    }
    catch (err) {
        res.status(404).json(err);
    }
}));
router.delete("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const result = yield coleccion().deleteOne({
            _id: new mongodb_1.ObjectId((_a = req.params) === null || _a === void 0 ? void 0 : _a.id),
        });
        res.json({ result });
    }
    catch (err) {
        res.status(404).json(err);
    }
}));
exports.default = router;
//# sourceMappingURL=routes.js.map