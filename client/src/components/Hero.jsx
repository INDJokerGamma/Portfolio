import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center bg-slate-50 dark:bg-neutral-900"
        >
            <div className="container mx-auto text-center px-4">

                {/* Heading */}
                <h1 className="font-poppins text-5xl md:text-6xl font-semibold mb-6 text-slate-900 dark:text-white leading-tight">
                    Hello, I&apos;m{" "}
                    <span className="text-blue-600">Piyush Dawkhare</span>
                </h1>

                {/* Subtitle */}
                <p className="font-inter max-w-3xl mx-auto text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                    MERN Stack Developer experienced with real-time web applications,
                    with working knowledge of Azure, Docker, Linux, and modern development workflows.
                </p>

                {/* Buttons */}
                <div className="flex justify-center gap-5 mb-12 font-inter">
                    <a
                        href="#projects"
                        className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition"
                    >
                        View My Work
                    </a>

                    {/* <a
                        href="/resume.pdf"
                        download
                        className="border border-blue-600 text-blue-600 px-8 py-3 rounded-full font-medium hover:bg-blue-50 dark:hover:bg-neutral-800 transition"
                    >
                        Download CV
                    </a> */}
                </div>

                {/* Social Icons
                <div className="flex justify-center gap-6 text-slate-600 dark:text-slate-400 text-xl">
                    <a
                        href="https://github.com/INDJokerGamma"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blue-600 transition"
                    >
                        <FaGithub />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/piyush-dawkhare/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blue-600 transition"
                    >
                        <FaLinkedinIn />
                    </a>
                </div> */}
            </div>
        </section>
    );
}
