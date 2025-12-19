import express from "express";
import Admin from "../models/AdminModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const router = express.Router();

router.post("/login", async (req, res) => {
    const admin = await Admin.findOne({ email: req.body.email });
    if (!admin) return res.sendStatus(401);

    const valid = await bcrypt.compare(req.body.password, admin.password);
    if (!valid) return res.sendStatus(401);

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET);
    res.json({ token });
});

export default router;
