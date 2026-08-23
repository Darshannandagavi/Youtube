import mongoose, { Schema } from "mongoose";

const historySchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      default: null,
    },

    short: {
      type: Schema.Types.ObjectId,
      ref: "Short",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// A user can have only one history entry for a particular video.
historySchema.index(
  { user: 1, video: 1 },
  {
    unique: true,
    partialFilterExpression: {
      video: { $exists: true, $ne: null },
    },
  },
);

// A user can have only one history entry for a particular short.
historySchema.index(
  { user: 1, short: 1 },
  {
    unique: true,
    partialFilterExpression: {
      short: { $exists: true, $ne: null },
    },
  },
);

export const History = mongoose.model("History", historySchema);
