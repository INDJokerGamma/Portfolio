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
                "Developed full-stack web applications using MongoDB, Express, React, and Node.js with a strong focus on performance and clean architecture."
        }
    ];

    return (
        <section
            id="experience"
            className="py-32 bg-slate-50 dark:bg-neutral-900"
        >
            <div className="container mx-auto px-4">

                {/* Heading */}
                <h2 className="font-poppins text-4xl md:text-5xl font-semibold text-center mb-20 text-slate-900 dark:text-white">
                    My <span className="text-blue-600">Experience</span>
                </h2>

                {/* Timeline */}
                <div className="relative border-l border-slate-300 dark:border-neutral-600 max-w-3xl mx-auto">
                    {data.map((item, index) => (
                        <div
                            key={index}
                            className="mb-16 ml-8 relative"
                        >
                            {/* Dot */}
                            <span className="absolute -left-[34px] top-1.5 w-4 h-4 bg-blue-600 rounded-full ring-4 ring-blue-600/20"></span>

                            {/* Content */}
                            <h3 className="font-poppins text-xl font-medium text-slate-900 dark:text-white mb-1">
                                {item.role}
                            </h3>

                            <p className="font-inter text-sm text-slate-500 dark:text-slate-400 mb-3">
                                {item.company} • {item.year}
                            </p>

                            <p className="font-inter text-slate-600 dark:text-slate-400 leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
