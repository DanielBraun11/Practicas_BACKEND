import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { getDB } from "./db/mongo";
import { ObjectId } from "mongodb";
import { User } from "./types/User";

dotenv.config();

const SECRET = process.env.SECRET as string;

export const signToken = (userId: string) =>
  jwt.sign({ userId }, SECRET, { expiresIn: "1h" });

export const getUserFromToken = async (token: string) => {
  try {
    const payload = jwt.verify(token, SECRET) as any;
    const db = getDB();
    return db.collection<User>("users").findOne({
      _id: new ObjectId(payload.userId),
    });
  } catch {
    return null;
  }
};
