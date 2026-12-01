const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      maxlength: [60, "Subject cannot exceed 60 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [5, "Description must be at least 5 characters"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      enum: {
        values: ["Lecture", "Assignment", "Exam Prep", "Project", "Reference", "Other"],
        message: "{VALUE} is not a valid category",
      },
      default: "Lecture",
    },
  },
  // createdAt is the "Created Date" of each note
  { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);