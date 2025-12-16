import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo";
import { Project } from "../types/Project";

const COLLECTION = "projects";

export const createProject = async (
  ownerId: string,
  input: {
    name: string;
    description?: string;
    startDate: string;
    endDate: string;
    memberIds?: string[];
  }
) => {
  const db = getDB();

  const start = new Date(input.startDate);
  const end = new Date(input.endDate);
  if (end <= start)
    throw new Error("endDate debe ser posterior a startDate");

  const owner = new ObjectId(ownerId);
  const members =
    input.memberIds?.map(id => new ObjectId(id)) ?? [];

  const result = await db.collection(COLLECTION).insertOne({
    name: input.name,
    description: input.description ?? "",
    startDate: start,
    endDate: end,
    owner,
    members,
  });

  return db.collection<Project>(COLLECTION)
    .findOne({ _id: result.insertedId });
};

export const getProjectById = async (id: string) => {
  const db = getDB();
  return db.collection<Project>(COLLECTION)
    .findOne({ _id: new ObjectId(id) });
};

export const getProjectsForUser = async (userId: string) => {
  const db = getDB();
  const _id = new ObjectId(userId);

  return db.collection<Project>(COLLECTION).find({
    $or: [{ owner: _id }, { members: _id }],
  }).toArray();
};

export const updateProject = async (id: string, input: any) => {
  const db = getDB();
  const _id = new ObjectId(id);

  const update: any = {};
  if (input.name) update.name = input.name;
  if (input.description) update.description = input.description;
  if (input.startDate) update.startDate = new Date(input.startDate);
  if (input.endDate) update.endDate = new Date(input.endDate);

  if (update.startDate && update.endDate && update.endDate <= update.startDate)
    throw new Error("endDate debe ser posterior a startDate");

  await db.collection(COLLECTION)
    .updateOne({ _id }, { $set: update });

  return getProjectById(id);
};

export const addMemberToProject = async (
  projectId: string,
  userId: string
) => {
  const db = getDB();
  await db.collection(COLLECTION).updateOne(
    { _id: new ObjectId(projectId) },
    { $addToSet: { members: new ObjectId(userId) } }
  );

  return getProjectById(projectId);
};

export const deleteProject = async (projectId: string) => {
  const db = getDB();
  await db.collection(COLLECTION)
    .deleteOne({ _id: new ObjectId(projectId) });
};
