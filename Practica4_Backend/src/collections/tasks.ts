import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo";
import { Task, TaskStatus } from "../types/Task";

const COLLECTION = "tasks";

export const getTasksByProjectId = async (projectId: string) => {
  const db = getDB();
  return db.collection<Task>(COLLECTION)
    .find({ projectId: new ObjectId(projectId) })
    .toArray();
};

export const createTask = async (
  projectId: string,
  input: {
    title: string;
    assignedTo?: string;
    status: TaskStatus;
    priority: "LOW" | "MEDIUM" | "HIGH";
    dueDate: string;
  }
) => {
  const db = getDB();

  const assignedTo = input.assignedTo
    ? new ObjectId(input.assignedTo)
    : undefined;

  const result = await db.collection(COLLECTION).insertOne({
    title: input.title,
    projectId: new ObjectId(projectId),
    assignedTo,
    status: input.status ?? "PENDING",
    priority: input.priority,
    dueDate: new Date(input.dueDate),
  });

  return db.collection<Task>(COLLECTION)
    .findOne({ _id: result.insertedId });
};

export const updateTaskStatus = async (
  taskId: string,
  status: TaskStatus
) => {
  const db = getDB();

  await db.collection(COLLECTION).updateOne(
    { _id: new ObjectId(taskId) },
    { $set: { status } }
  );

  return db.collection<Task>(COLLECTION)
    .findOne({ _id: new ObjectId(taskId) });
};

export const deleteTasksByProjectId = async (projectId: string) => {
  const db = getDB();
  await db.collection(COLLECTION).deleteMany({
    projectId: new ObjectId(projectId),
  });
};
