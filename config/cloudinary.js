import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME || "djumcgapf",
    api_key: process.env.API_KEY || process.env.CLOUDINARY_API_KEY || "847538661132143",
    api_secret: process.env.API_SECRET || process.env.CLOUDINARY_API_SECRET || "O6i6lmPQQJpnxz6dtpHHdbaabAY",
});

export default cloudinary;