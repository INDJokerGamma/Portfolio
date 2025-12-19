import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    title: String,
    description: String,
    tags: [String],
    github: String,
    demo: String,
    image: String
});

export default mongoose.model("Project", projectSchema);
