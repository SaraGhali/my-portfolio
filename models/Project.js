import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true, // For backward compatibility with existing dynamic endpoints like /projects/angular/[projectId]
    },
    title: {
      type: String,
      required: [true, "Please provide a project title"],
      trim: true,
    },
    body: {
      type: String,
      required: [true, "Please provide a project description"],
    },
    category: {
      type: String,
      required: [true, "Please specify a category"],
      enum: ["react", "angular"],
    },
    tags: {
      type: [String],
      default: [],
    },
    strategy: {
      type: String,
      required: true, // E.g., 'SSR', 'ISR', 'SSG'
    },
    color: {
      type: String,
      default: "#61dafb",
    },
    userId: {
      type: Number,
      default: 1, // Association with mock author (user ID 1)
    },
  },
  { timestamps: true }
);

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);
