import { Schema, model, models } from "mongoose";

const educationSchema = new Schema(
  {
    degree: { type: String, required: true },
    institution: { type: String, required: true },
    status: { type: String, default: "" },
    detail: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false },
);

export const Education =
  models.Education || model("Education", educationSchema);