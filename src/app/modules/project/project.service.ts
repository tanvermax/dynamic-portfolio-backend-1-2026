import httpStatus from "http-status";
import { Project } from "./project.model";

const getAll = async () => Project.find().sort({ order: 1, createdAt: 1 });

const createOne = async (payload: any) => Project.create(payload);

const updateOne = async (id: string, payload: any) => {
  const doc = await Project.findByIdAndUpdate(id, payload, { new: true });
  if (!doc) {
    throw Object.assign(new Error("Project not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }
  return doc;
};

const deleteOne = async (id: string) => {
  const doc = await Project.findByIdAndDelete(id);
  if (!doc) {
    throw Object.assign(new Error("Project not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }
  return doc;
};

export const ProjectService = { getAll, createOne, updateOne, deleteOne };