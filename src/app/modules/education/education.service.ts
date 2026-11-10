import httpStatus from "http-status";
import { Education } from "./education.model";

const getAll = async () =>
  Education.find().sort({ order: 1, createdAt: 1 });

const createOne = async (payload: any) => Education.create(payload);

const updateOne = async (id: string, payload: any) => {
  const doc = await Education.findByIdAndUpdate(id, payload, { new: true });
  if (!doc) {
    throw Object.assign(new Error("Education not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }
  return doc;
};

const deleteOne = async (id: string) => {
  const doc = await Education.findByIdAndDelete(id);
  if (!doc) {
    throw Object.assign(new Error("Education not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }
  return doc;
};

export const EducationService = { getAll, createOne, updateOne, deleteOne };