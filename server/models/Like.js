import mongoose, { Schema } from "mongoose";

const likeSchema = new Schema(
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

// Prevent the same user from liking the same video multiple times
likeSchema.index(
  { user: 1, video: 1 },
  {
    unique: true,
    partialFilterExpression: {
      video: { $exists: true },
    },
  },
);

// Prevent the same user from liking the same short multiple times
likeSchema.index(
  { user: 1, short: 1 },
  {
    unique: true,
    partialFilterExpression: {
      short: { $exists: true },
    },
  },
);

export const Like = mongoose.model("Like", likeSchema);
