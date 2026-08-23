import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "uploads",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ width: 500, height: 500, crop: "limit" }],
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
});


const bannerStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "youtube/channel-banners",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [
      {
        width: 2560,
        height: 1440,
        crop: "limit",
        quality: "auto",
        fetch_format: "auto",
      },
    ],
  },
});

export const bannerUpload = multer({
  storage: bannerStorage,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});


export default upload;
