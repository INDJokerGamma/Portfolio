import { Mail, MapPin, Linkedin } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-32 bg-slate-50 dark:bg-neutral-900">
            <div className="container">
                {/* Heading */}
                <h2 className="text-4xl font-bold text-center mb-6 text-slate-900 dark:text-white">
                    Get In <span className="text-blue-600">Touch</span>
                </h2>

                <p className="text-center text-slate-600 dark:text-slate-400 mb-16 max-w-2xl mx-auto">
                    Have a project, internship opportunity, or idea in mind?
                    Let’s connect and build something meaningful together.
                </p>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-16 items-start">
                    {/* Left Info */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-8 text-slate-900 dark:text-white">
                            Contact Information
                        </h3>

                        <ul className="space-y-6 text-slate-600 dark:text-slate-400">
                            <li className="flex items-center gap-4">
                                <Mail className="text-blue-600" size={20} />
                                <span>piyushdawkhare0000@email.com</span>
                            </li>

                            <li className="flex items-center gap-4">
                                <Linkedin className="text-blue-600" size={20} />
                                <span>https://www.linkedin.com/in/piyush-dawkhare/</span>
                            </li>

                            <li className="flex items-center gap-4">
                                <MapPin className="text-blue-600" size={20} />
                                <span>India</span>
                            </li>
                        </ul>
                    </div>

                    {/* Right Form */}
                    <form
                        className="bg-white dark:bg-neutral-800 shadow-lg rounded-2xl p-8 space-y-5"
                    >
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full px-4 py-3 rounded-lg bg-slate-100 dark:bg-neutral-700 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            className=" w-full px-4 py-3 rounded-lg bg-slate-100 dark:bg-neutral-700 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />

                        <textarea
                            rows="4"
                            placeholder="Your Message"
                            className="w-full px-4 py-3 rounded-lg bg-slate-100 dark:bg-neutral-700 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded-full font-medium hover:bg-blue-700 transition"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
