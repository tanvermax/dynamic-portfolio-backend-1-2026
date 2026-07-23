// trouser.model.ts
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
    slug: { type: String, unique: true, index: true }, // ✅ index যোগ করুন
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

// ✅ Pre-save middleware for auto-slug generation (যদি slug না থাকে)
TrouserSchema.pre('save', async function(next) {
  if (this.isModified('name') && !this.slug) {
    const baseSlug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
    
    let slug = `${baseSlug}-trouser`;
    let counter = 0;
    
    // @ts-ignore
    while (await this.constructor.exists({ slug, _id: { $ne: this._id } })) {
      slug = `${baseSlug}-trouser-${counter}`;
      counter++;
    }
    
    this.slug = slug;
  }
  next();
});

export const Trouser = model<ITrouser>("Trouser", TrouserSchema);