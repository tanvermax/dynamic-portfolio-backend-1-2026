import { Schema, model, models } from "mongoose";

const experienceSchema = new Schema(
  {
    title: { type: String, required: true },
    company: { type: String, default: "" },
    duration: { type: String, default: "" },
    bullets: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false },
);

export const Experience =
  models.Experience || model("Experience", experienceSchema);