import mongoose from "mongoose";
import dotenv from "dotenv";

import { Category } from "../models/Category.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

dotenv.config();

const DEFAULT_CATEGORY = {
  name: "General",
  slug: "general",
  description: "General video content",
};

const assignDefaultCategory = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected.");

    let category = await Category.findOne({
      slug: DEFAULT_CATEGORY.slug,
    });

    if (!category) {
      category = await Category.create(DEFAULT_CATEGORY);
      console.log(`Created category: ${category.name}`);
    } else {
      console.log(`Using existing category: ${category.name}`);
    }

    const videoResult = await Video.updateMany(
      { category: { $exists: false } },
      { $set: { category: category._id } },
    );

    const shortResult = await Short.updateMany(
      { category: { $exists: false } },
      { $set: { category: category._id } },
    );

    console.log(`Videos updated: ${videoResult.modifiedCount}`);

    console.log(`Shorts updated: ${shortResult.modifiedCount}`);

    console.log("Category migration completed.");
  } catch (err) {
    console.error("Category migration failed:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

assignDefaultCategory();
