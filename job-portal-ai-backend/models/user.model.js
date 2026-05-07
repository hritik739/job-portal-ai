import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullname: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phoneNumber: { type: String, default: "" },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["student", "experienced", "recruiter"],
      default: "student",
    },
    profile: {
      bio: { type: String, default: "" },
      skills: { type: [String], default: [] },
      experience: {
        type: String,
        default: "",
      },
      resumeText: { type: String, default: "" },
      companyName: {
        type: String,
        default: "",
      },
      designation: {
        type: String,
        default: "",
      },
      education: {
        type: String,
        default: "",
      },
    },
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);
