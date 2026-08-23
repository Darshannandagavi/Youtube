import mongoose, { Schema } from "mongoose";

const watchLaterSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
    },

    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
    },
  },
  {
    timestamps: true,
  },
);

// Prevent duplicate videos in Watch Later
watchLaterSchema.index(
  { user: 1, video: 1 },
  {
    unique: true,
    partialFilterExpression: {
      video: { $exists: true },
    },
  },
);

// Prevent duplicate shorts in Watch Later
watchLaterSchema.index(
  { user: 1, short: 1 },
  {
    unique: true,
    partialFilterExpression: {
      short: { $exists: true },
    },
  },
);

export const WatchLater = mongoose.model("WatchLater", watchLaterSchema);
