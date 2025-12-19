export default function Experience() {
    const data = [
        {
            role: "Frontend Developer Intern",
            company: "Startup XYZ",
            year: "2024",
            description:
                "Worked on building responsive UI components using React and Tailwind CSS. Collaborated with backend teams to integrate REST APIs."
        },
        {
            role: "MERN Stack Developer",
            company: "Freelance",
            year: "2025",
            description:
                "Developed full-stack web applications using MongoDB, Express, React, and Node.js with focus on performance and clean architecture."
        }
    ];

    return (
        <section id="experience" className="py-32">
            <div className="container">
                {/* Heading */}
                <h2 className="text-4xl font-bold text-center mb-20">
                    My <span className="text-blue-600">Experience</span>
                </h2>

                {/* Timeline */}
                <div className="relative border-l-2 border-slate-300 ml-4">
                    {data.map((item, index) => (
                        <div key={index} className="mb-16 ml-8 relative">
                            {/* Dot */}
                            <span className="absolute -left-[34px] top-1 w-4 h-4 bg-blue-600 rounded-full"></span>

                            {/* Content */}
                            <h3 className="text-xl font-semibold mb-1">
                                {item.role}
                            </h3>

                            <p className="text-sm text-slate-500 mb-3">
                                {item.company} • {item.year}
                            </p>

                            <p className="text-slate-600 max-w-xl">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
