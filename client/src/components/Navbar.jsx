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
        <nav className="fixed top-0 w-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur border-b border-slate-200 dark:border-neutral-800 z-50">
            <div className="container h-16 flex items-center justify-between">
                {/* Logo */}
                <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
                    Piyush <span className="text-blue-600">Dawkhare</span>
                </h1>

                {/* Links + Toggle */}
                <div className="flex items-center gap-8 text-sm text-slate-600 dark:text-slate-300">
                    {["home", "about", "skills", "projects", "contact"].map(item => (
                        <Link
                            key={item}
                            to={item}
                            smooth
                            offset={-80}
                            className="cursor-pointer hover:text-blue-600 transition"
                        >
                            {item.charAt(0).toUpperCase() + item.slice(1)}
                        </Link>
                    ))}

                    {/* THEME TOGGLE */}
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-neutral-800 transition"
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
        </nav>
    );
}
