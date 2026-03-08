import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const schemeSchema = new Schema(
  {
    schemeId: { type: String, required: true, index: true }, // maps to in-code schemes.id
    title: { type: String, required: true },
    category: String,
    state: String,
    eligibility: String,
    deadline: Date,
    officialLink: String,
    description: String,
    benefits: String,
    popularityScore: Number,
  },
  { timestamps: true }
);

export type SchemeDocument = InferSchemaType<typeof schemeSchema>;

export const Scheme: Model<SchemeDocument> =
  (mongoose.models.Scheme as Model<SchemeDocument>) ||
  mongoose.model<SchemeDocument>("Scheme", schemeSchema);

