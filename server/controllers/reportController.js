import mongoose from "mongoose";

import Report from "../models/Report.js";
import {Video} from "../models/Video.js";
import User from "../models/User.js";

const VALID_REASONS = [
  "sexual_content",
  "violent_or_repulsive",
  "hateful_or_abusive",
  "harmful_or_dangerous",
  "spam_or_misleading",
  "copyright",
  "other",
];

const VALID_TARGET_TYPES = ["video", "short", "channel"];

/*
|--------------------------------------------------------------------------
| Create report
|--------------------------------------------------------------------------
*/

export const createReport = async (req, res) => {
  try {
    const { targetType, targetId, reason, description = "" } = req.body;

    if (!targetType || !targetId || !reason) {
      return res.status(400).json({
        message: "targetType, targetId and reason are required.",
      });
    }

    if (!VALID_TARGET_TYPES.includes(targetType)) {
      return res.status(400).json({
        message: "Invalid report target.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(targetId)) {
      return res.status(400).json({
        message: "Invalid target ID.",
      });
    }

    if (!VALID_REASONS.includes(reason)) {
      return res.status(400).json({
        message: "Invalid report reason.",
      });
    }

    if (description && description.length > 1000) {
      return res.status(400).json({
        message: "Description cannot exceed 1000 characters.",
      });
    }

    /*
     * Find the target so we can store a useful
     * title/name in the report.
     */

    let target;
    let targetTitle = "";

    if (targetType === "video" || targetType === "short") {
      target = await Video.findById(targetId).select("title");

      if (!target) {
        return res.status(404).json({
          message: "Content not found.",
        });
      }

      targetTitle = target.title || "";
    }

    if (targetType === "channel") {
      target = await User.findById(targetId).select("name");

      if (!target) {
        return res.status(404).json({
          message: "Channel not found.",
        });
      }

      targetTitle = target.name || "";
    }

    /*
     * Prevent the same user from repeatedly
     * reporting the exact same content/reason.
     */

    const existingReport = await Report.findOne({
      reporter: req.user._id,
      targetType,
      targetId,
      reason,
      status: {
        $in: ["pending", "reviewing"],
      },
    });

    if (existingReport) {
      return res.status(409).json({
        message: "You have already reported this content for this reason.",
        report: existingReport,
      });
    }

    const report = await Report.create({
      reporter: req.user._id,
      targetType,
      targetId,
      targetTitle,
      reason,
      description: description.trim(),
    });

    return res.status(201).json({
      message: "Report submitted successfully.",
      report,
    });
  } catch (error) {
    console.error("Create report error:", error);

    return res.status(500).json({
      message: "Failed to submit report.",
    });
  }
};

/*
|--------------------------------------------------------------------------
| Get current user's report history
|--------------------------------------------------------------------------
*/

export const getMyReports = async (req, res) => {
  try {
    const reports = await Report.find({
      reporter: req.user._id,
    })
      .sort({
        createdAt: -1,
      })
      .lean();

    return res.status(200).json({
      reports,
    });
  } catch (error) {
    console.error("Get report history error:", error);

    return res.status(500).json({
      message: "Failed to load report history.",
    });
  }
};

/*
|--------------------------------------------------------------------------
| Get one report
|--------------------------------------------------------------------------
*/

export const getMyReport = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid report ID.",
      });
    }

    const report = await Report.findOne({
      _id: id,
      reporter: req.user._id,
    }).lean();

    if (!report) {
      return res.status(404).json({
        message: "Report not found.",
      });
    }

    return res.status(200).json({
      report,
    });
  } catch (error) {
    console.error("Get report error:", error);

    return res.status(500).json({
      message: "Failed to load report.",
    });
  }
};
