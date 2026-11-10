import httpStatus from "http-status";
import { Experience } from "./experience.model";

const getAll = async () =>
  Experience.find().sort({ order: 1, createdAt: 1 });

const createOne = async (payload: any) => Experience.create(payload);

const updateOne = async (id: string, payload: any) => {
  const doc = await Experience.findByIdAndUpdate(id, payload, { new: true });
  if (!doc) {
    throw Object.assign(new Error("Experience not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }
  return doc;
};

const deleteOne = async (id: string) => {
  const doc = await Experience.findByIdAndDelete(id);
  if (!doc) {
    throw Object.assign(new Error("Experience not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }
  return doc;
};

export const ExperienceService = { getAll, createOne, updateOne, deleteOne };