export default function Certificates() {
    const certificates = [
        {
            title: "MERN Stack Development",
            issuer: "Udemy",
            year: "2024",
            description:
                "Comprehensive training covering React, Node.js, Express, MongoDB, and full-stack project development."
        },
        {
            title: "Microsoft Azure Fundamentals",
            issuer: "Microsoft Learn",
            year: "2024",
            description:
                "Learned core cloud concepts including Azure services, virtual machines, networking, and security."
        },
        {
            title: "Data Structures & Algorithms",
            issuer: "Coding Platform",
            year: "2023",
            description:
                "Focused on problem-solving, recursion, arrays, linked lists, stacks, queues, and trees."
        }
    ];

    return (
        <section
            id="certificates"
            className="py-32 bg-slate-50 dark:bg-neutral-900 transition-colors"
        >
            <div className="container mx-auto px-4">

                {/* Heading */}
                <h2 className="font-poppins text-4xl md:text-5xl font-semibold text-center mb-20 text-slate-900 dark:text-white">
                    My <span className="text-blue-600">Certificates</span>
                </h2>

                {/* Certificates Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {certificates.map((cert, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-neutral-800 rounded-2xl p-8
                                       border border-slate-200 dark:border-neutral-700
                                       hover:shadow-lg transition"
                        >
                            <h3 className="font-poppins text-xl font-medium mb-2 text-slate-900 dark:text-white">
                                {cert.title}
                            </h3>

                            <p className="font-inter text-sm text-slate-500 dark:text-slate-400 mb-4">
                                {cert.issuer} • {cert.year}
                            </p>

                            <p className="font-inter text-slate-600 dark:text-slate-400 leading-relaxed">
                                {cert.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
