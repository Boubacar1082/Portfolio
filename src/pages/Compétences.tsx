import {
  FaReact, FaNodeJs, FaFigma, FaHtml5, FaCss3Alt, FaLaravel, FaCode,
} from "react-icons/fa"
import {
  SiMongodb, SiTailwindcss, SiExpress, SiJavascript, SiTypescript, SiMysql, 
  SiGithub, SiGit,
} from "react-icons/si"

export default function Skills() {
  const categories = [
    {
      name: "Front-end",
      skills: [
        { icon: <FaHtml5 size={80} className="text-[#E34F26]" />, percent: 95, name: "HTML" },
        { icon: <FaCss3Alt size={80} className="text-[#1572B6]" />, percent: 90, name: "CSS" },
        { icon: <SiJavascript size={80} className="text-[#F7DF1E]" />, percent: 85, name: "JavaScript" },
        { icon: <SiTypescript size={80} className="text-[#3178C6]" />, percent: 80, name: "TypeScript" },
        { icon: <FaReact size={80} className="text-[#61DBFB]" />, percent: 85, name: "React" },
        { icon: <SiTailwindcss size={80} className="text-[#38BDF8]" />, percent: 80, name: "TailwindCSS" },
        { icon: <FaLaravel size={80} className="text-[#FF2D20]" />, percent: 75, name: "Laravel" },
      ],
    },
    {
      name: "Back-end | Design | Outil",
      skills: [
        { icon: <FaNodeJs size={80} className="text-[#68A063]" />, percent: 90, name: "Node.js" },
        { icon: <SiExpress size={80} className="dark:text-white text-black" />, percent: 70, name: "Express" },
        { icon: <SiMongodb size={80} className="text-[#4DB33D]" />, percent: 75, name: "MongoDB" },
        { icon: <SiMysql size={80} className="text-[#4479A1]" />, percent: 65, name: "MySQL" },
        { icon: <SiGit size={80} className="text-[#F05032]" />, percent: 85, name: "Git" },
        { icon: <SiGithub size={80} className="dark:text-white text-black" />, percent: 80, name: "GitHub" },
        { icon: <FaFigma size={80} className="text-[#F24E1E]" />, percent: 65, name: "Figma" },
      ],
    },
  ]

  return (
    <div className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white min-h-screen p-10 transition">
      {/* Titre général */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold flex items-center justify-center gap-4">
          <FaCode className="text-yellow-400" />
          Mes Compétences
        </h1>
      </div>

      {/* Conteneur des 3 cards en colonne */}
      <div className="flex flex-row gap-16">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 transition"
          >
            {/* Titre catégorie centré */}
            <h2 className="text-3xl text-center font-bold mb-8 border-b-4 border-green-500 inline-block">
              {cat.name}
            </h2>

            <div className="flex flex-wrap gap-12 justify-center">
              {cat.skills.map((skill, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="relative w-40 h-40 flex items-center justify-center">
                    {/* Cercle de progression */}
                    <svg className="absolute w-40 h-40 -rotate-90">
                      <circle
                        className="text-gray-300 dark:text-gray-700"
                        strokeWidth="10"
                        stroke="currentColor"
                        fill="transparent"
                        r="70"
                        cx="80"
                        cy="80"
                      />
                      <circle
                        className="text-blue-500"
                        strokeWidth="10"
                        strokeDasharray={2 * Math.PI * 70}
                        strokeDashoffset={2 * Math.PI * 70 - (2 * Math.PI * 70 * skill.percent) / 100}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r="70"
                        cx="80"
                        cy="80"
                      />
                    </svg>

                    {/* Icône au centre */}
                    <div>{skill.icon}</div>
                  </div>
                  <p className="mt-4 text-lg font-semibold">
                    {skill.name} - {skill.percent}%
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
