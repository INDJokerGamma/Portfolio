import { useState } from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaJava,
  FaGitAlt
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMongodb,
  SiVite,
  SiCplusplus,
  SiPython,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiPostman
} from "react-icons/si";

import { FiCode } from "react-icons/fi";

const skillsData = [
  { name: "HTML", level: 95, category: "web", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS", level: 95, category: "web", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "JavaScript", level: 95, category: "web", icon: <FaJs className="text-yellow-400" /> },
  { name: "React.js", level: 90, category: "web", icon: <FaReact className="text-cyan-400" /> },
  { name: "Tailwind CSS", level: 80, category: "web", icon: <SiTailwindcss className="text-sky-400" /> },
  { name: "Node.js", level: 60, category: "web", icon: <FaNodeJs className="text-green-500" /> },
  { name: "MongoDB", level: 70, category: "web", icon: <SiMongodb className="text-green-600" /> },

  { name: "C++", level: 70, category: "coding", icon: <SiCplusplus className="text-blue-600" /> },
  { name: "Java", level: 50, category: "coding", icon: <FaJava className="text-red-500" /> },
  { name: "Python", level: 60, category: "coding", icon: <SiPython className="text-yellow-500" /> },

  { name: "NumPy", level: 60, category: "ml", icon: <SiNumpy className="text-blue-500" /> },
  { name: "Pandas", level: 60, category: "ml", icon: <SiPandas className="text-indigo-500" /> },
  { name: "Scikit-learn", level: 50, category: "ml", icon: <SiScikitlearn className="text-orange-500" /> },

  { name: "Vite", level: 80, category: "tools", icon: <SiVite className="text-purple-500" /> },
  { name: "Git & GitHub", level: 80, category: "tools", icon: <FaGitAlt className="text-orange-600" /> },
  { name: "Postman", level: 75, category: "tools", icon: <SiPostman className="text-orange-500" /> },
  { name: "VS Code", level: 90, category: "tools", icon: <FiCode className="text-blue-500" /> }
];

const filters = [
  { label: "All", value: "all" },
  { label: "Web Dev", value: "web" },
  { label: "Coding", value: "coding" },
  { label: "ML", value: "ml" },
  { label: "Tools", value: "tools" }
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredSkills =
    activeFilter === "all"
      ? skillsData
      : skillsData.filter(skill => skill.category === activeFilter);

  return (
    <section
      id="skills"
      className="py-32 bg-slate-50 dark:bg-neutral-900"
    >
      <div className="container mx-auto px-4">

        {/* Heading */}
        <h2 className="font-poppins text-4xl md:text-5xl font-semibold text-center mb-12 text-slate-900 dark:text-white">
          My <span className="text-blue-600">Skills</span>
        </h2>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap font-inter">
          {filters.map(filter => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition
                ${activeFilter === filter.value
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-neutral-700 hover:border-blue-600"
                }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map(skill => (
            <div
              key={skill.name}
              className="bg-white dark:bg-neutral-800 rounded-2xl p-6
                         border border-slate-200 dark:border-neutral-700
                         hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              {/* Icon + Name */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3 font-inter font-medium text-slate-900 dark:text-white">
                  <span className="text-2xl">{skill.icon}</span>
                  <span>{skill.name}</span>
                </div>
                <span className="font-inter text-sm text-slate-500 dark:text-slate-400">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="h-2 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                <div
                  className="h-2 bg-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
