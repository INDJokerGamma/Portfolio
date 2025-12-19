import axios from "axios";
import { useState } from "react";

export default function Admin() {
    const [project, setProject] = useState({ title: "", description: "" });

    const submit = async () => {
        await axios.post("/api/projects", project, {
            headers: { Authorization: localStorage.token }
        });
    };

    return (
        <div className="p-10">
            <input placeholder="Title" onChange={e => setProject({ ...project, title: e.target.value })} />
            <textarea placeholder="Description" onChange={e => setProject({ ...project, description: e.target.value })} />
            <button onClick={submit}>Add Project</button>
        </div>
    );
}
