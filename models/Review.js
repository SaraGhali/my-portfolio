import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema(
  {
    projectId: {
      type: Number,
      required: [true, "Reviews must be associated with a project ID"],
      index: true,
    },
    name: {
      type: String,
      required: [true, "Please provide your name"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Please provide your email"],
      trim: true,
      lowercase: true,
    },
    body: {
      type: String,
      required: [true, "Review content cannot be empty"],
    },
    rating: {
      type: Number,
      required: [true, "Please provide a rating between 1 and 5"],
      min: 1,
      max: 5,
      default: 4,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false, // Optional, can be posted by anonymous comments or associated users
    },
  },
  { timestamps: true }
);

export default mongoose.models.Review || mongoose.model("Review", ReviewSchema);
