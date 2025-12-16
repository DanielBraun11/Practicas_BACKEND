import { MongoClient, Db } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGO_URL as string;
let db: Db;

export const connectToMongoDB = async () => {
  const client = new MongoClient(uri);
  await client.connect();
  db = client.db();
  console.log("✅ MongoDB conectado");
};

export const getDB = () => {
  if (!db) throw new Error("❌ La base de datos no está conectada");
  return db;
};
