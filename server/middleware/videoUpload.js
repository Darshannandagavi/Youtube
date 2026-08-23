import multer from "multer";

const storage = multer.memoryStorage();

const videoUpload = multer({
  storage,
  limits: {
    fileSize: 500 * 1024 * 1024, // 500 MB
  },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === "video") {
      if (file.mimetype.startsWith("video/")) {
        return cb(null, true);
      }

      return cb(new Error("Only video files are allowed for video."));
    }

    if (file.fieldname === "thumbnail") {
      if (file.mimetype.startsWith("image/")) {
        return cb(null, true);
      }

      return cb(new Error("Only image files are allowed for thumbnail."));
    }

    cb(new Error("Unexpected file field."));
  },
});

export default videoUpload;
