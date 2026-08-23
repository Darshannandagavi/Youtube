import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    targetType: {
      type: String,
      enum: ["video", "short", "channel"],
      required: true,
    },

    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },

    targetTitle: {
      type: String,
      default: "",
    },

    reason: {
      type: String,
      enum: [
        "sexual_content",
        "violent_or_repulsive",
        "hateful_or_abusive",
        "harmful_or_dangerous",
        "spam_or_misleading",
        "copyright",
        "other",
      ],
      required: true,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "reviewing", "resolved", "rejected"],
      default: "pending",
      index: true,
    },

    adminNote: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

reportSchema.index({
  reporter: 1,
  createdAt: -1,
});

reportSchema.index({
  targetType: 1,
  targetId: 1,
});

const Report = mongoose.model("Report", reportSchema);

export default Report;
