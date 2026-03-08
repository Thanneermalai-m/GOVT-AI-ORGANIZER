import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const bookmarkSchema = new Schema(
  {
    userEmail: { type: String, required: true, index: true },
    schemeId: { type: String, required: true },
    savedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

bookmarkSchema.index({ userEmail: 1, schemeId: 1 }, { unique: true });

export type BookmarkDocument = InferSchemaType<typeof bookmarkSchema>;

export const Bookmark: Model<BookmarkDocument> =
  (mongoose.models.Bookmark as Model<BookmarkDocument>) ||
  mongoose.model<BookmarkDocument>("Bookmark", bookmarkSchema);

