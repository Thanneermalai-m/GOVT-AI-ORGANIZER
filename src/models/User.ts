import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

export type UserRole = "student" | "citizen";

const studentProfileSchema = new Schema(
  {
    age: Number,
    education: String,
    course: String,
    income: Number,
    state: String,
    careerGoal: String,
  },
  { _id: false }
);

const citizenProfileSchema = new Schema(
  {
    age: Number,
    occupation: String,
    income: Number,
    state: String,
    category: String,
    needs: [String],
  },
  { _id: false }
);

const userSchema = new Schema(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["student", "citizen"], required: true },
    studentProfile: studentProfileSchema,
    citizenProfile: citizenProfileSchema,
  },
  { timestamps: true }
);

export type UserDocument = InferSchemaType<typeof userSchema>;

export const User: Model<UserDocument> =
  (mongoose.models.User as Model<UserDocument>) ||
  mongoose.model<UserDocument>("User", userSchema);

