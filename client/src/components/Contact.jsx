import { Mail, MapPin, Linkedin, Phone } from "lucide-react";

export default function Contact() {
    return (
        <section
            id="contact"
            className="py-32 bg-slate-50 dark:bg-neutral-900"
        >
            <div className="container mx-auto px-4">

                {/* Heading */}
                <h2 className="font-poppins text-4xl md:text-5xl font-semibold text-center mb-6 text-slate-900 dark:text-white">
                    Get In <span className="text-blue-600">Touch</span>
                </h2>

                <p className="font-inter text-center text-slate-600 dark:text-slate-400 mb-20 max-w-2xl mx-auto leading-relaxed">
                    Have a project, internship opportunity, or idea in mind?
                    Let’s connect and build something meaningful together.
                </p>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-20 items-start">

                    {/* Left Info */}
                    <div>
                        <h3 className="font-poppins text-2xl font-semibold mb-8 text-slate-900 dark:text-white">
                            Contact Information
                        </h3>

                        <ul className="space-y-6 font-inter text-slate-600 dark:text-slate-400">
                            <li className="flex items-center gap-4">
                                <Mail className="text-blue-600" size={20} />
                                <a
                                    href="mailto:piyushdawkhare0000@email.com"
                                    className="hover:text-blue-600 transition"
                                >
                                    Mail
                                </a>
                            </li>

                            <li className="flex items-center gap-4">
                                <Linkedin className="text-blue-600" size={20} />
                                <a
                                    href="https://www.linkedin.com/in/piyush-dawkhare/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-blue-600 transition break-all"
                                >
                                    Linkedin
                                </a>
                            </li>
                            <li className="flex items-center gap-4">
                                <Phone className="text-blue-600" size={20} />
                                <a
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-blue-600 transition break-all"
                                >
                                    {"+91 70579 78207"}
                                </a>
                            </li>

                            <li className="flex items-center gap-4">
                                <MapPin className="text-blue-600" size={20} />
                                <span>India</span>
                            </li>
                        </ul>
                    </div>

                    {/* Right Form */}
                    <form
                        className="bg-white dark:bg-neutral-800
                                   border border-slate-200 dark:border-neutral-700
                                   rounded-2xl p-8 shadow-lg space-y-6"
                    >
                        <input
                            type="text"
                            label="Name"
                            placeholder="Your Name"
                            className="font-inter w-full px-4 py-3 rounded-lg
                                       bg-slate-100 dark:bg-neutral-700
                                       text-slate-900 dark:text-white
                                       placeholder-slate-500
                                       focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            className="font-inter w-full px-4 py-3 rounded-lg
                                       bg-slate-100 dark:bg-neutral-700
                                       text-slate-900 dark:text-white
                                       placeholder-slate-500
                                       focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />

                        <textarea
                            rows="5"
                            placeholder="Your Message"
                            className="font-inter w-full px-4 py-3 rounded-lg
                                       bg-slate-100 dark:bg-neutral-700
                                       text-slate-900 dark:text-white
                                       placeholder-slate-500
                                       focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                        />

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded-full
                                       font-inter font-medium
                                       hover:bg-blue-700 transition"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
