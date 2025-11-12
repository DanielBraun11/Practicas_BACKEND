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
exports.getDb = exports.connectMongoDB = void 0;
const mongodb_1 = require("mongodb");
let client;
let dB;
const dbName = "Libros";
const connectMongoDB = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const mongoUrl = `mongodb+srv://${process.env.USER_MONGO}:${process.env.USER_PASSWORD}@${process.env.MONGO_CLUSTER}.ocdeybu.mongodb.net/?appName=${process.env.MONGO_APP_NAME}`;
        //mongodb+srv://danielbraunsandino_db_user:7YgkP4ZYTMRiWVMS@cluster11.ocdeybu.mongodb.net/?appName=Cluster11
        client = new mongodb_1.MongoClient(mongoUrl);
        yield client.connect();
        dB = client.db(dbName);
        console.log("Connected to mongodb at db " + dbName);
    }
    catch (error) {
        console.log("Error mongo: ", error);
    }
});
exports.connectMongoDB = connectMongoDB;
const getDb = () => dB;
exports.getDb = getDb;
//# sourceMappingURL=mongo.js.map