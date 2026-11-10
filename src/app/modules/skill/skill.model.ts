import { Schema, model, models } from "mongoose";

const skillSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, default: "" },
    icon: { type: String, default: "react" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false },
);

export const Skill = models.Skill || model("Skill", skillSchema);