const { Worker } = require("bullmq");
const { connection } = require("../config/redis");
const db = require("../config/db");
const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// email dispatch worker
const emailDispatchWorker = new Worker(
  "emailDispatch",
  async (job) => {
    const { taskId, message } = job.data;
    try {
      const info = await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.TEMP_EMAIL,
        subject: "Task Update Notification",
        text: message,
      });
      await db("email_jobs").insert({
        task_id: taskId,
        status: "sent",
        message: message,
        created_at: new Date(),
      });
    } catch (err) {
      console.error("Email sending failed:", err.message);
      await db("email_jobs").insert({
        task_id: taskId,
        status: "failed",
        message: err.message,
        created_at: new Date(),
      });
    }
  },
  { connection }
);

module.exports = emailDispatchWorker;
