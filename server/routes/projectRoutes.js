import express from "express";
import Project from "../models/ProjectModel.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", async (_, res) => {
    res.json(await Project.find());
});

router.post("/", auth, async (req, res) => {
    res.json(await Project.create(req.body));
});

router.delete("/:id", auth, async (req, res) => {
    await Project.findByIdAndDelete(req.params.id);
    res.sendStatus(200);
});

export default router;
