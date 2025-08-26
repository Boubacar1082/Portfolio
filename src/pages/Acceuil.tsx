// import { motion } from "framer-motion";
// import OIP from "../assets/OIP.png";

// export default function Hero() {
//   return (
//     <section id="hero" className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center px-6 md:px-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
      
//       <div className="flex-1 flex flex-col items-start md:items-start space-y-6">
//         <motion.h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
//           Salut, je suis <span className="text-blue-600">Boubacar</span>
//         </motion.h1>

//         <motion.p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 max-w-xl" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
//           Développeur web full-stack passionné, je crée des applications modernes et performantes. Je transforme les idées en solutions numériques.
//         </motion.p>

//         <motion.a href="#projects" className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 0.8 }}>
//           Voir mes projets
//         </motion.a>
//       </div>

//       <motion.div className="flex-1 mb-10 md:mb-0" initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
//         <img src={OIP} alt="Boubacar" className="rounded-xl shadow-2xl border-4 border-blue-500 dark:border-purple-500"/>
//       </motion.div>
//     </section>
//   );
// }




// import { motion } from "framer-motion";

// export default function Home() {
//   return (
//     <section className="relative w-full min-h-screen overflow-hidden flex items-center justify-center text-center">

//       {/* Background dégradé animé */}
//       <motion.div
//         className="absolute top-0 left-0 w-full h-full"
//         animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
//         transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//         style={{
//           background: "linear-gradient(90deg, #3b82f6, #10b981, #06b6d4, #3b82f6)",
//           backgroundSize: "400% 400%",
//           filter: "blur(120px)",
//           zIndex: -1,
//         }}
//       />

//       {/* Contenu central */}
//       <motion.div
//         className="max-w-5xl px-4"
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//       >
//         {/* Titre principal */}
//         <motion.h1
//           className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text 
//                      bg-gradient-to-r from-blue-500 via-green-400 to-teal-400 mb-6"
//           animate={{ scale: [1, 1.05, 1] }}
//           transition={{ duration: 2, repeat: Infinity }}
//         >
//           Boubacar Diallo
//         </motion.h1>

//         {/* Sous-titre */}
//         <motion.p
//           className="text-lg md:text-2xl text-gray-800 dark:text-gray-200 mb-8"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.5, duration: 1.5 }}
//         >
//           Développeur Web Junior | Créateur de solutions modernes et interactives
//         </motion.p>

//         {/* Boutons CTA */}
//         <motion.div
//           className="flex flex-col md:flex-row gap-4 justify-center"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1, duration: 1 }}
//         >
//           <motion.a
//             href="#projets"
//             className="px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-blue-500 via-green-400 to-teal-400 shadow-lg hover:scale-105 transition-transform duration-300"
//             whileHover={{ scale: 1.1 }}
//           >
//             Mes Projets
//           </motion.a>
//           <motion.a
//             href="#contact"
//             className="px-6 py-3 rounded-full font-semibold text-white border-2 border-blue-500 hover:border-green-400 hover:text-green-400 transition-colors duration-300"
//             whileHover={{ scale: 1.05 }}
//           >
//             Me Contacter
//           </motion.a>
//         </motion.div>
//       </motion.div>

//       {/* Illustration ou logo à droite */}
//       <motion.div
//         className="absolute bottom-0 right-0 md:bottom-10 md:right-10 w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-blue-500 via-green-400 to-teal-400 rounded-full opacity-30 blur-2xl"
//         animate={{ rotate: [0, 10, -10, 0] }}
//         transition={{ duration: 10, repeat: Infinity }}
//       />
//     </section>
//   );
// }


import { motion } from "framer-motion";
import { Briefcase, Mail, Download } from "lucide-react";
import OIP from "../assets/OIP.png";

export default function Home() {
  return (
    <section className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-16 bg-gray-50 dark:bg-gray-800">

      {/* Contenu texte */}
      <motion.div
        className="flex-1 text-center md:text-left"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Titre */}
        <motion.p
          className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-4 max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1.2 }}
        >
          Bonjour je suis
        </motion.p>
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-12"
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 1.2 }}
        >
          Boubacar DIALLO
        </motion.h1>

        {/* Sous-titre */}
        <motion.p
          className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-12 max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1.2 }}
        >
          Développeur Web Junior passionné par la création d’expériences digitales élégantes et performantes.
          Si vous recherchez un développeur motivé, créatif et rigoureux, 
          vous êtes au bon endroit.
        </motion.p>

        {/* Boutons CTA */}
        <motion.div
            className="flex flex-col md:flex-row gap-4 justify-center md:justify-start mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
        >
            {/* Voir mes projets */}
            <motion.a
                href="#projets"
                className="px-6 py-3 flex items-center gap-2 rounded-md font-semibold text-white bg-gradient-to-r from-blue-500 via-green-400 to-teal-400 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
            >
                <Briefcase size={18} /> Voir mes projets
            </motion.a>

            {/* Me contacter */}
            <motion.a
                href="#contact"
                className="px-6 py-3 flex items-center gap-2 rounded-md font-semibold text-gray-900 dark:text-gray-100 border-2 border-blue-500 dark:border-teal-400 hover:border-green-400 hover:text-green-400 shadow-md transition-all duration-300"
                whileHover={{ scale: 1.03 }}
            >
                <Mail size={18} /> Me contacter
            </motion.a>

            {/* Télécharger CV */}
            <motion.a
                href="/assets/MonCV.pdf" // <-- Remplace par le lien vers ton CV
                download
                className="px-6 py-3 flex items-center gap-2 rounded-md font-semibold text-white bg-gradient-to-r from-teal-400 via-green-400 to-blue-500 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
            >
                <Download size={18} /> Télécharger CV
            </motion.a>
            </motion.div>

      </motion.div>

      {/* Illustration / image */}
      <motion.div
        className="flex-1 mt-10 md:mt-0 md:ml-10 max-w-md w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-xl"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img
          src= {OIP} // <-- Remplace par ton image
          alt="Illustration"
          className="w-full h-full object-cover rounded-lg"
        />
      </motion.div>

    </section>
  );
}

