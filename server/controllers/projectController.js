import Project from "../models/ProjectModel.js";

export const getProjects = async (req, res) => {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
};

export const createProject = async (req, res) => {
    const project = await Project.create(req.body);
    res.json(project);
};

export const deleteProject = async (req, res) => {
    await Project.findByIdAndDelete(req.params.id);
    res.sendStatus(200);
};
