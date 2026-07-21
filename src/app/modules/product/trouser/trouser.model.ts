import { model, Schema } from "mongoose";
import { ITrouser, ISizeChartRow } from "./trouser.interface";

const SizeChartRowSchema = new Schema<ISizeChartRow>(
  {
    size: { type: String, required: true },
    waist: { type: String, required: true },
    halfThigh: { type: String, required: true },
    length: { type: String, required: true },
  },
  { _id: false }
);

const TrouserSchema = new Schema<ITrouser>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number },
    description: { type: String },
    detailsDescription: { type: String },
    category: { type: String, default: "Trouser" },
    selectedSizes: [{ type: String, required: true }],
    sizeChartMode: { type: String, enum: ["table", "image"], default: "table" },
    sizeChartData: [SizeChartRowSchema],
    sizeChartImage: { type: String },
    productImages: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

export const Trouser = model<ITrouser>("Trouser", TrouserSchema);