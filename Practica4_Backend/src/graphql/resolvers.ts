import { IResolvers } from "@graphql-tools/utils";
import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo";
import { createUser, findUserByEmail, getAllUsers } from "../collections/users";

import {
  addMemberToProject,
  createProject,
  deleteProject,
  getProjectById,
  getProjectsForUser,
  updateProject,
} from "../collections/projects";

import {
  createTask,
  deleteTasksByProjectId,
  getTasksByProjectId,
  updateTaskStatus,
} from "../collections/tasks";

import { signToken } from "../auth";
import { User } from "../types/User";

export const resolvers: IResolvers = {
  Query: {
    myProjects: async (_, __, { user }) => {
      if (!user) throw new Error("No autenticado");
      return getProjectsForUser(user._id.toString());
    },

    projectDetails: async (_, { projectId }, { user }) => {
      if (!user) throw new Error("No autenticado");
      return getProjectById(projectId);
    },

    users: async (_, __, { user }) => {
      if (!user) throw new Error("No autenticado");
      return getAllUsers();
    },
  },

  Project: {
    owner: async (parent) => {
      const db = getDB();
      return db.collection<User>("users")
        .findOne({ _id: parent.owner as ObjectId });
    },

    members: async (parent) => {
      const db = getDB();
      return db.collection<User>("users")
        .find({ _id: { $in: parent.members } })
        .toArray();
    },

    tasks: async (parent) => {
      return getTasksByProjectId(parent._id.toString());
    },
  },

  Task: {
    assignedTo: async (parent) => {
      if (!parent.assignedTo) return null;
      const db = getDB();
      return db.collection<User>("users")
        .findOne({ _id: parent.assignedTo as ObjectId });
    },
  },

  Mutation: {
    register: async (_, { input }) => {
      const { username, email, password } = input;
      const userId = await createUser(username, email, password);

      const db = getDB();
      const user = await db.collection<User>("users")
        .findOne({ _id: new ObjectId(userId) });

      const token = signToken(userId);
      return { token, user };
    },

    login: async (_, { input }) => {
      const { email, password } = input;
      const user = await findUserByEmail(email);
      if (!user) throw new Error("Credenciales inválidas");

      const bcrypt = await import("bcryptjs");
      const ok = await bcrypt.compare(password, user.password);
      if (!ok) throw new Error("Credenciales inválidas");

      const token = signToken(user._id.toString());
      return { token, user };
    },

    createProject: async (_, { input }, { user }) => {
      if (!user) throw new Error("No autenticado");
      return createProject(user._id.toString(), input);
    },

    updateProject: async (_, { id, input }, { user }) => {
      if (!user) throw new Error("No autenticado");
      return updateProject(id, input);
    },

    addMember: async (_, { projectId, userId }, { user }) => {
      if (!user) throw new Error("No autenticado");
      return addMemberToProject(projectId, userId);
    },

    deleteProject: async (_, { id }, { user }) => {
      if (!user) throw new Error("No autenticado");

      await deleteTasksByProjectId(id);
      await deleteProject(id);
      return true;
    },

    createTask: async (_, { projectId, input }, { user }) => {
      if (!user) throw new Error("No autenticado");
      return createTask(projectId, input);
    },

    updateTaskStatus: async (_, { taskId, status }, { user }) => {
      if (!user) throw new Error("No autenticado");
      return updateTaskStatus(taskId, status);
    },
  },
};
