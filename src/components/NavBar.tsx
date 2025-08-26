import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Menu, X, Home, User, Briefcase, Mail, Code } from "lucide-react";

export default function NavbarPortfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const links = [
    { name: "Accueil", icon: <Home size={16} /> },
    { name: "À propos", icon: <User size={16} /> },
    { name: "Compétences", icon: <Code size={16} /> },
    { name: "Projets", icon: <Briefcase size={16} /> },
    { name: "Contact", icon: <Mail size={16} /> },
  ];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <nav className="fixed w-full z-50">
      {/* Background animé */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full rounded-b-xl"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        style={{
          background: darkMode
            ? "linear-gradient(90deg, #1f2937, #0f766e, #2563eb, #0f766e)"
            : "linear-gradient(90deg, #3b82f6, #10b981, #06b6d4, #3b82f6)",
          backgroundSize: "400% 400%",
        }}
      />
      
      <div className={`relative max-w-7xl mx-auto px-4 py-3 flex justify-between items-center 
                       backdrop-blur-md shadow-lg text-gray-900 dark:text-gray-100`}>
        {/* Logo */}
        <motion.div
          className={`text-2xl font-bold cursor-pointer text-transparent bg-clip-text 
                      ${darkMode 
                        ? 'bg-gradient-to-r from-green-400 via-teal-400 to-blue-500' 
                        : 'bg-gradient-to-r from-blue-500 via-green-400 to-teal-400'}`}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Boubacar DIALLO
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex gap-4">
            {links.map((link, idx) => (
              <motion.a
                key={idx}
                href={`#${link.name.toLowerCase()}`}
                className={`px-4 py-2 flex items-center gap-2 rounded-full font-semibold border-2 border-transparent transition-all duration-300 shadow-lg
                            ${darkMode 
                              ? 'text-white bg-gray-800/30 hover:bg-gradient-to-r from-green-400 via-teal-400 to-blue-500 hover:shadow-green-400/50' 
                              : 'text-gray-900 bg-white/30 hover:bg-gradient-to-r from-blue-500 via-green-400 to-teal-400 hover:shadow-blue-400/50'}`}
                whileHover={{ scale: 1.1 }}
              >
                {link.icon} {link.name}
              </motion.a>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition 
                        ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
          >
            {darkMode ? <Sun className="text-green-400" /> : <Moon className="text-blue-600" />}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition 
                        ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
          >
            {darkMode ? <Sun className="text-green-400" /> : <Moon className="text-blue-600" />}
          </button>

          <button onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className={`md:hidden mt-2 p-4 rounded-lg flex flex-col gap-4 text-center shadow-lg backdrop-blur-md 
                      ${darkMode ? 'bg-gray-900/30 text-gray-100' : 'bg-white/80 text-gray-900'} transition-colors duration-500`}
        >
          {links.map((link, idx) => (
            <a
              key={idx}
              href={`#${link.name.toLowerCase()}`}
              className={`px-4 py-2 flex items-center gap-2 rounded-full font-semibold border-2 border-transparent transition-all duration-300 shadow-lg
                          ${darkMode 
                            ? 'text-white bg-gray-800/30 hover:bg-gradient-to-r from-green-400 via-teal-400 to-blue-500 hover:shadow-green-400/50' 
                            : 'text-gray-900 bg-white/30 hover:bg-gradient-to-r from-blue-500 via-green-400 to-teal-400 hover:shadow-blue-400/50'}`}
            >
              {link.icon} {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
