import httpStatus from "http-status";
import { Skill } from "./skill.model";

const getAll = async () => Skill.find().sort({ order: 1, createdAt: 1 });

const createOne = async (payload: any) => Skill.create(payload);

const updateOne = async (id: string, payload: any) => {
  const doc = await Skill.findByIdAndUpdate(id, payload, { new: true });
  if (!doc) {
    throw Object.assign(new Error("Skill not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }
  return doc;
};

const deleteOne = async (id: string) => {
  const doc = await Skill.findByIdAndDelete(id);
  if (!doc) {
    throw Object.assign(new Error("Skill not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }
  return doc;
};

export const SkillService = { getAll, createOne, updateOne, deleteOne };