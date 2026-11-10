import httpStatus from "http-status";
import { Blog } from "./blog.model";

const getAll = async () => Blog.find().sort({ order: 1, createdAt: -1 });

const createOne = async (payload: any) => Blog.create(payload);

const updateOne = async (id: string, payload: any) => {
  const doc = await Blog.findByIdAndUpdate(id, payload, { new: true });
  if (!doc) {
    throw Object.assign(new Error("Blog not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }
  return doc;
};

const deleteOne = async (id: string) => {
  const doc = await Blog.findByIdAndDelete(id);
  if (!doc) {
    throw Object.assign(new Error("Blog not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }
  return doc;
};

export const BlogService = { getAll, createOne, updateOne, deleteOne };