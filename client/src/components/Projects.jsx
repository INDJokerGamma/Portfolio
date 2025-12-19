export default function Projects() {
    const projects = [
        {
            title: "MERN Portfolio Website",
            description:
                "A full-stack personal portfolio built using React, Tailwind CSS, Node.js, Express, and MongoDB.",
            tech: ["React", "Node.js", "MongoDB", "Tailwind"],
            link: "#"
        },
        {
            title: "Expense Tracker App",
            description:
                "A web application to track daily expenses, categorize spending, and analyze savings using charts.",
            tech: ["React", "Chart.js", "Local Storage"],
            link: "#"
        },
        {
            title: "Student Management System",
            description:
                "CRUD-based system for managing student records with authentication and role-based access.",
            tech: ["React", "Express", "MongoDB"],
            link: "#"
        }
    ];

    return (
        <section id="projects" className="py-32 bg-slate-50">
            <div className="container">
                {/* Heading */}
                <h2 className="text-4xl font-bold text-center mb-6">
                    My <span className="text-blue-600">Projects</span>
                </h2>

                <p className="text-center text-slate-600 max-w-3xl mx-auto mb-16">
                    Here are some of the projects I’ve worked on, showcasing my skills in
                    full-stack development and problem-solving.
                </p>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-3 gap-10">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow hover:shadow-xl transition p-6 flex flex-col"
                        >
                            <h3 className="text-xl font-semibold mb-3">
                                {project.title}
                            </h3>

                            <p className="text-slate-600 mb-4 flex-grow">
                                {project.description}
                            </p>

                            {/* Tech stack */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((t, i) => (
                                    <span
                                        key={i}
                                        className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <a
                                href={project.link}
                                className="text-blue-600 font-medium hover:underline"
                            >
                                View Project →
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
