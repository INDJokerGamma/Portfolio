export default function About() {
    return (
        <section
            id="about"
            className="py-32 bg-slate-50 dark:bg-neutral-900 transition-colors"
        >
            <div className="container">
                {/* Section Title */}
                <h2 className="text-4xl font-bold text-center mb-20 text-slate-900 dark:text-white">
                    About <span className="text-blue-600">Me</span>
                </h2>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Right Image */}
                    <div className="flex justify-center">
                        <div className="bg-white dark:bg-neutral-800 p-4 rounded-2xl shadow-lg transition-colors">
                            <img
                                src="/profile.jpg"
                                alt="Piyush Dawkhare"
                                className="w-80 h-96 object-cover rounded-xl"
                            />
                        </div>
                    </div>
                    
                    {/* Left Content */}
                    <div>
                        <h3 className="text-2xl md:text-3xl font-semibold mb-6 leading-snug text-slate-800 dark:text-slate-100">
                            Aspiring Software Engineer & <br />
                            Full Stack Web Developer
                        </h3>

                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                            🎓 I am currently in my 3<sup>rd</sup> year of B.Tech (CSE) at Walchand College of Engineering, Sangli , With over{" "}
                            <span className="text-blue-600 font-semibold dark:text-slate-200">
                                1.5+ years
                            </span>{" "}
                            of hands-on experience, I specialize in building fast,
                            responsive, and user-focused web applications using the{" "}
                            <span className="text-blue-600 font-semibold">MERN stack</span>.

                        </p>

                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-10">
                            I enjoy crafting scalable front-end interfaces with React and
                            Tailwind CSS, while designing efficient back-end systems using
                            Node.js, Express, and MongoDB. I’m passionate about clean code,
                            modern UI/UX, and transforming ideas into real-world products.
                        </p>

                        {/* Buttons */}
                        <div className="flex gap-4 flex-wrap">
                            <a
                                href="#contact"
                                className="bg-blue-600 text-white px-7 py-3 rounded-full font-medium hover:bg-blue-700 transition"
                            >
                                Get In Touch
                            </a>

                            <a
                                href="/resume.pdf"
                                download
                                className="border border-blue-600 text-blue-600 dark:text-blue-400 px-7 py-3 rounded-full font-medium hover:bg-blue-50 dark:hover:bg-neutral-800 transition"
                            >
                                Download CV
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
