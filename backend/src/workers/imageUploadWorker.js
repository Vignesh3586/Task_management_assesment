const { Worker } = require("bullmq");
const { connection } = require("../config/redis");
const db = require("../config/db");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const UPLOAD_DIR = path.resolve("uploads");
const THUMB_DIR = path.join(UPLOAD_DIR, "thumbnails");

if (!fs.existsSync(THUMB_DIR)) {
  fs.mkdirSync(THUMB_DIR, { recursive: true });
}

// image upload worker
const imageUploadWorker = new Worker(
  "imageProcess",
  async (job) => {
    try {
      const { docId, filePath, taskId } = job.data;
      const fileName = path.basename(filePath);
      const thumbName = `thumb_${fileName}`;
      const thumbPath = path.join(THUMB_DIR, thumbName);
      await sharp(filePath).resize(256).toFile(thumbPath);
      const publicThumbUrl = `/uploads/thumbnails/${thumbName}`;
      await db("task_documents")
        .where("doc_id", docId)
        .update({
          thumbnail_url: publicThumbUrl,
          status: "completed",
        });
      if (global.io) {
        global.io.emit("imageProcessed", {
          taskId,
          docId,
          thumbnail_url: publicThumbUrl
        });
      }
      return { success: true, thumbnail_url: publicThumbUrl };
    } catch (error) {
      console.error("Image processing failed:", error);
      throw error;
    }
  },
  { connection }
);

module.exports = imageUploadWorker;
