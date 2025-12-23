import { Link } from "react-scroll";
import { Moon, Sun } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
    const { theme, setTheme } = useContext(ThemeContext);

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    return (
        <nav
            className="fixed top-0 w-full z-50
                       bg-white/80 dark:bg-neutral-900/80
                       backdrop-blur border-b border-slate-200 dark:border-neutral-800
                       animate-[fadeDown_0.6s_ease-out]"
        >
            <div className="container mx-auto h-16 flex items-center justify-between px-4">

                {/* Logo */}
                <h1 className="font-poppins text-xl font-semibold text-slate-900 dark:text-white">
                    Piyush <span className="text-blue-600">Dawkhare</span>
                </h1>

                {/* Links + Toggle */}
                <div className="flex items-center gap-8 font-inter text-sm text-slate-600 dark:text-slate-300">

                    {["home", "about", "skills", "projects", "contact"].map(item => (
                        <Link
                            key={item}
                            to={item}
                            smooth
                            offset={-80}
                            duration={500}
                            spy
                            activeClass="text-blue-600"
                            className="relative cursor-pointer transition-colors
                                       hover:text-blue-600
                                       after:absolute after:left-1/2 after:-bottom-1
                                       after:h-[2px] after:w-0 after:bg-blue-600
                                       after:transition-all after:duration-300
                                       hover:after:w-full hover:after:left-0"
                        >
                            {item.charAt(0).toUpperCase() + item.slice(1)}
                        </Link>
                    ))}

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full
                                   hover:bg-slate-200 dark:hover:bg-neutral-800
                                   transition transform hover:rotate-12"
                        aria-label="Toggle theme"
                    >
                        {theme === "dark" ? (
                            <Sun size={18} className="text-yellow-400" />
                        ) : (
                            <Moon size={18} />
                        )}
                    </button>
                </div>
            </div>

            {/* Animation Keyframes */}
            <style jsx>{`
                @keyframes fadeDown {
                    from {
                        opacity: 0;
                        transform: translateY(-12px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </nav>
    );
}
