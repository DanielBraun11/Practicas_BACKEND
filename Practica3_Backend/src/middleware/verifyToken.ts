import dotenv from "dotenv";
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JwtPayload } from "../types";

dotenv.config();

const SECRET = process.env.SECRET;

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export const verifyToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    res.status(401).json({ message: "Token requerido" });
    return;
  }

  jwt.verify(token, SECRET as string, (err, decoded) => {
    if (err || !decoded) {
      res.status(401).json({ message: "Token inválido" });
      return;
    }

    req.user = decoded as JwtPayload;
    next();
  });
};
