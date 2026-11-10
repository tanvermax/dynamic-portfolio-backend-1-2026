import { Schema, model, models } from "mongoose";

const contactSchema = new Schema(
  {
    email: { type: String, default: "" },
    location: { type: String, default: "" },
    timezone: { type: String, default: "" },
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    headerSubtitle: { type: String, default: "" },
  },
  { timestamps: true, versionKey: false },
);

export const Contact = models.Contact || model("Contact", contactSchema);