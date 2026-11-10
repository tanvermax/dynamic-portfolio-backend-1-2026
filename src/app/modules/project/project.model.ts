import { Schema, model, models } from "mongoose";

const projectSchema = new Schema(
  {
    name: { type: String, required: true },
    image: { type: String, default: "" },
    techStack: { type: String, default: "" },
    description: { type: String, default: "" },
    liveLink: { type: String, default: "" },
    github: { type: String, default: "" },
    challenges: { type: String, default: "" },
    improvements: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false },
);

export const Project = models.Project || model("Project", projectSchema);