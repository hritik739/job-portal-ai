import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    requirements: {
      type: [String],
      default: [],
    },
    salary: {
      type: String,
      default: "Not disclosed",
    },
    experienceLevel: {
      type: String,
      default: "Fresher",
    },
    location: {
      type: String,
      required: true,
    },
    jobType: {
      type: String,
      default: "Full Time",
    },
    companyName: {
      type: String,
      required: true,
    },
    companyLogo: {
      type: String,
      default: "",
    },
    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    isClosed: {
      type: Boolean,
      default: false,
    },
    candidateType: {
      type: String,
      enum: ["student_fresher", "experienced", "both"],
      default: "both",
    },
  },
  { timestamps: true },
);

export const Job = mongoose.model("Job", jobSchema);
