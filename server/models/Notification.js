import mongoose, { Schema } from "mongoose";

const notificationSchema = new Schema(
  {
    recipient: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    type: {
      type: String,
      enum: ["subscribe", "comment", "like"],
      required: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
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

    comment: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
    },

    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

notificationSchema.index({
  recipient: 1,
  createdAt: -1,
});

export const Notification = mongoose.model("Notification", notificationSchema);
