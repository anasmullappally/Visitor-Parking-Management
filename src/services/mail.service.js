import nodemailer from "nodemailer";
import { EMAIL_PASS, EMAIL_USER } from "../config/env.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

export const sendLoginNotification = async (toEmail) => {
  const mailOptions = {
    from: EMAIL_USER,
    to: toEmail,
    subject: "Login Alert - Visitor Parking System",
    html: `
      <h3>Login Successful</h3>
      <p>You have successfully logged in to the Visitor Parking Management System.</p>
      <p>Time: ${new Date().toLocaleString()}</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};
