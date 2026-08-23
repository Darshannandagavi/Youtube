import mongoose, { Schema } from "mongoose";

const playlistSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Playlist name is required"],
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    videos: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
      },
    ],

    shorts: [
      {
        type: Schema.Types.ObjectId,
        ref: "Short",
      },
    ],
  },
  {
    timestamps: true,
  },
);

const Playlist = mongoose.model("Playlist", playlistSchema);

export default Playlist;
