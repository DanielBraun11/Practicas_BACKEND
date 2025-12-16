import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo";
import bcrypt from "bcryptjs";
import { User } from "../types/User";

const COLLECTION = "users";

export const createUser = async (
  username: string,
  email: string,
  password: string
) => {
  const db = getDB();

  const existing = await db.collection<User>(COLLECTION).findOne({
    $or: [{ email }, { username }],
  });
  if (existing) throw new Error("Usuario o email ya existen");

  const hashed = await bcrypt.hash(password, 10);

  const result = await db.collection(COLLECTION).insertOne({
    username,
    email,
    password: hashed,
    createdAt: new Date(),
  });

  return result.insertedId.toString();
};

export const findUserByEmail = async (email: string) => {
  const db = getDB();
  return db.collection<User>(COLLECTION).findOne({ email });
};

export const findUserById = async (id: string) => {
  const db = getDB();
  return db.collection<User>(COLLECTION)
    .findOne({ _id: new ObjectId(id) });
};

export const getAllUsers = async () => {
  const db = getDB();
  return db.collection<User>(COLLECTION).find().toArray();
};
