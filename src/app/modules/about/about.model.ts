import { Schema, model, models } from "mongoose";

const aboutSchema = new Schema(
  {
    bio1: { type: String, default: "" },
    bio2: { type: String, default: "" },
    bio3: { type: String, default: "" },
    image: { type: String, default: "" },
    degree: { type: String, default: "" },
    institution: { type: String, default: "" },
    location: { type: String, default: "" },
    email: { type: String, default: "" },
    focusAreas: { type: String, default: "" },
  },
  { timestamps: true, versionKey: false },
);

export const About = models.About || model("About", aboutSchema);