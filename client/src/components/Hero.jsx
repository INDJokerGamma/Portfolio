import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export default function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center bg-slate-50 dark:bg-neutral-900"
        >
            <div className="container text-center">
                {/* Heading */}
                <h1 className="text-5xl md:text-6xl font-bold mb-6 text-slate-900 dark:text-white">
                    Hi, I&apos;m{" "}
                    <span className="text-blue-600">Piyush Dawkhare</span>
                </h1>

                {/* Subtitle */}
                <p className="max-w-3xl mx-auto text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
                    MERN Stack Developer and UI/UX enthusiast, crafting responsive,
                    user-focused web applications that balance performance with
                    pixel-perfect design.
                </p>

                {/* Buttons */}
                <div className="flex justify-center gap-5 mb-12">
                    <a
                        href="#projects"
                        className="bg-blue-600 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-700 transition"
                    >
                        View My Work
                    </a>

                    <a
                        href="/resume.pdf"
                        download
                        className="border border-blue-600 text-blue-600 px-8 py-3 rounded-full font-medium hover:bg-blue-50 dark:hover:bg-neutral-800 transition"
                    >
                        Download CV
                    </a>
                </div>

                {/* Social Icons */}
                <div className="flex justify-center gap-6 text-slate-600 dark:text-slate-400 text-xl">
                    <a
                        href="https://github.com/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blue-600 transition"
                    >
                        <FaGithub />
                    </a>
                    <a
                        href="https://linkedin.com/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blue-600 transition"
                    >
                        <FaLinkedinIn />
                    </a>
                </div>
            </div>
        </section>
    );
}
