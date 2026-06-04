import multer from "multer";
import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";

const receiptDir = path.resolve("uploads", "receipts");
fs.mkdirSync(receiptDir, { recursive: true });

const allowedMimeTypes = new Set([
    "image/png",
    "image/jpeg",
    "application/pdf",
]);

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, receiptDir);
    },
    filename: (_reqq, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        cb(null, `${crypto.randomUUID()}${ext}`);
    },
});

export const receiptUpload = multer({
    storage,
    limits: {
        fileSize: 10 * 1024 * 1024,
    },
    fileFilter: (_req, file, cb) => {
        if(!allowedMimeTypes.has(file.mimetype)) {
            cb(new Error("Receipt must be a PNG, JPG, or PDF"));
            return;
        }

        cb(null, true);
    },
});