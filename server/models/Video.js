import mongoose, { Schema } from "mongoose";

const videoSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      index: true, // Indexed for better search performance
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    videoUrl: {
      type: String, // Cloudinary or AWS S3 URL
      required: [true, "Video URL is required"],
    },
    videoPublicId: {
      type: String, // Required for deleting/updating the file on the cloud
      required: true,
    },
    thumbnailUrl: {
      type: String,
      required: [true, "Thumbnail URL is required"],
    },
    thumbnailPublicId: {
      type: String,
      required: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User", // Assuming your user model is named "User"
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
      index: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number, // Usually stored in seconds
      required: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  },
);

export const Video = mongoose.model("Video", videoSchema);
