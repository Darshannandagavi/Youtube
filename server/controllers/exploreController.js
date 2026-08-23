import { Category } from "../models/Category.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── GET ALL CATEGORIES ────────────────────────────────────

export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 }).lean();

    res.status(200).json(categories);
  } catch (err) {
    console.error("Get categories error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch categories.",
    });
  }
};

// ─── GET CONTENT BY CATEGORY ────────────────────────────────

export const getCategoryContent = async (req, res) => {
  try {
    const { slug } = req.params;

    const category = await Category.findOne({
      slug: slug.toLowerCase(),
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found.",
      });
    }

    const [videos, shorts] = await Promise.all([
      Video.find({ category: category._id })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),

      Short.find({ category: category._id })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),
    ]);

    res.status(200).json({
      category,
      videos,
      shorts,
      total: videos.length + shorts.length,
    });
  } catch (err) {
    console.error("Get category content error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch category content.",
    });
  }
};

// ─── CREATE CATEGORY ────────────────────────────────────────

export const createCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Category name is required.",
      });
    }

    const generatedSlug =
      slug?.trim().toLowerCase() ||
      name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const existingCategory = await Category.findOne({
      $or: [{ name: name.trim() }, { slug: generatedSlug }],
    });

    if (existingCategory) {
      return res.status(400).json({
        message: "Category already exists.",
      });
    }

    const category = await Category.create({
      name: name.trim(),
      slug: generatedSlug,
      description: description?.trim() || "",
    });

    res.status(201).json({
      message: "Category created successfully.",
      category,
    });
  } catch (err) {
    console.error("Create category error:", err);

    res.status(500).json({
      message: err.message || "Failed to create category.",
    });
  }
};

// ─── UPDATE CATEGORY ────────────────────────────────────────

export const updateCategory = async (req, res) => {
  try {
    const { name, slug, description } = req.body;

    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found.",
      });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          message: "Category name cannot be empty.",
        });
      }

      category.name = name.trim();
    }

    if (slug !== undefined) {
      if (!slug.trim()) {
        return res.status(400).json({
          message: "Category slug cannot be empty.",
        });
      }

      category.slug = slug.trim().toLowerCase();
    }

    if (description !== undefined) {
      category.description = description.trim();
    }

    await category.save();

    res.status(200).json({
      message: "Category updated successfully.",
      category,
    });
  } catch (err) {
    console.error("Update category error:", err);

    res.status(500).json({
      message: err.message || "Failed to update category.",
    });
  }
};

// ─── DELETE CATEGORY ────────────────────────────────────────

export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found.",
      });
    }

    const [videoCount, shortCount] = await Promise.all([
      Video.countDocuments({ category: category._id }),
      Short.countDocuments({ category: category._id }),
    ]);

    if (videoCount > 0 || shortCount > 0) {
      return res.status(400).json({
        message: "Cannot delete a category that contains videos or shorts.",
      });
    }

    await Category.findByIdAndDelete(category._id);

    res.status(200).json({
      message: "Category deleted successfully.",
    });
  } catch (err) {
    console.error("Delete category error:", err);

    res.status(500).json({
      message: err.message || "Failed to delete category.",
    });
  }
};
