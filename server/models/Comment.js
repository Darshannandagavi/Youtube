import mongoose, { Schema } from "mongoose";

const commentSchema = new Schema(
  {
    content: {
      type: String,
      required: [true, "Comment content is required"],
      trim: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true, // Every comment must have an author
    },
    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      // Optional: Used if the comment is on a standard video
    },
    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
      // Optional: Used if the comment is on a short
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  },
);

export const Comment = mongoose.model("Comment", commentSchema);
