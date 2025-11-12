"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Cargando variables de entorno...");
const express_1 = __importDefault(require("express"));
const mongo_1 = require("./mongo");
const routes_1 = __importDefault(require("./routes"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
console.log(process.env.USER_MONGO);
(0, mongo_1.connectMongoDB)();
console.log("Conexión con MongoDB establecida");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/api/Books", routes_1.default);
app.listen(3000, () => console.log("La API ha comenzado"));
//# sourceMappingURL=index.js.map