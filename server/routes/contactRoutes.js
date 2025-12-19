//Email service for contact form submissions


import express from "express";
import nodemailer from "nodemailer";
import Contact from "../models/ContactModel.js";

const router = express.Router();

router.post("/", async (req, res) => {
    const data = await Contact.create(req.body);

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL,
            pass: process.env.EMAIL_PASS
        }
    });

    await transporter.sendMail({
        to: process.env.EMAIL,
        subject: "New Portfolio Message",
        text: data.message
    });

    res.json({ success: true });
});

export default router;
