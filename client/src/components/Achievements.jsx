export default function Achievements() {
    const achievements = [
        {
            title: "Hackathon Finalist",
            year: "2024",
            description:
                "Selected for the final round of a national-level hackathon by building a MERN-based project with real-world use cases."
        },
        {
            title: "Microsoft Learn Student Ambassador",
            year: "2024",
            description:
                "Organized and delivered technical workshops focused on Microsoft technologies and web development."
        },
        {
            title: "1000+ Coding Problems Solved",
            year: "2023 – 2025",
            description:
                "Consistently practiced problem-solving across platforms to strengthen data structures and algorithmic thinking."
        }
    ];

    return (
        <section
            id="achievements"
            className="py-32 bg-slate-50 dark:bg-neutral-900 transition-colors"
        >  
            <div className="container mx-auto px-4">

                {/* Heading */}
                <h2 className="font-poppins text-4xl md:text-5xl font-semibold text-center mb-20 text-slate-900 dark:text-white">
                    My <span className="text-blue-600">Achievements</span>
                </h2>

                {/* Achievements List */}
                <div className="max-w-4xl mx-auto space-y-12">
                    {achievements.map((item, index) => (
                        <div
                            key={index}
                            className="flex gap-6"
                        >
                            {/* Indicator */}
                            <div className="flex-shrink-0">
                                <span className="block w-3 h-3 mt-2 bg-blue-600 rounded-full"></span>
                            </div>

                            {/* Content */}
                            <div>
                                <h3 className="font-poppins text-xl font-medium text-slate-900 dark:text-white mb-1">
                                    {item.title}
                                </h3>

                                <p className="font-inter text-sm text-slate-500 dark:text-slate-400 mb-2">
                                    {item.year}
                                </p>

                                <p className="font-inter text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
