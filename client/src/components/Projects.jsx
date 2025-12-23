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
        <section
            id="projects"
            className="py-32 bg-slate-50 dark:bg-neutral-900"
        >
            <div className="container mx-auto px-4">

                {/* Heading */}
                <h2 className="font-poppins text-4xl md:text-5xl font-semibold text-center mb-6 text-slate-900 dark:text-white">
                    My <span className="text-blue-600">Projects</span>
                </h2>

                <p className="font-inter text-center text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-16">
                    Here are some of the projects I’ve worked on, showcasing my skills in
                    full-stack development and problem-solving.
                </p>

                {/* Projects Grid */}
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group bg-white dark:bg-neutral-800 rounded-2xl p-6 flex flex-col
                                       border border-slate-200 dark:border-neutral-700
                                       hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <h3 className="font-poppins text-xl font-medium mb-3 text-slate-900 dark:text-white">
                                {project.title}
                            </h3>

                            <p className="font-inter text-slate-600 dark:text-slate-400 mb-5 flex-grow leading-relaxed">
                                {project.description}
                            </p>

                            {/* Tech stack */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((t, i) => (
                                    <span
                                        key={i}
                                        className="font-inter text-xs bg-blue-100 dark:bg-blue-500/10
                                                   text-blue-600 dark:text-blue-400
                                                   px-3 py-1 rounded-full"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <a
                                href={project.link}
                                className="font-inter text-blue-600 dark:text-blue-400 font-medium
                                           group-hover:underline"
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
