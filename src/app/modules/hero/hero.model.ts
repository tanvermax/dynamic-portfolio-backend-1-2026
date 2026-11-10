import { Schema, model, models } from "mongoose";

const heroSchema = new Schema(
  {
    greeting: { type: String, default: "" },
    name: { type: String, default: "" },
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    cvLink: { type: String, default: "" },
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    image: { type: String, default: "" },
  },
  { timestamps: true, versionKey: false },
);

export const Hero = models.Hero || model("Hero", heroSchema);