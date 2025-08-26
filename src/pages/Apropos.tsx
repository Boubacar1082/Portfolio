import { motion } from "framer-motion";
import { Download, Mail, MapPin, Github, Linkedin } from "lucide-react";
import Photo from "../assets/OIP.png"; // remplace si tu veux une autre image

export default function About() {
  const skills = [
    "HTML5","CSS3","JavaScript","TypeScript","React","Node.js",
    "Tailwind CSS","Git/GitHub","REST API","MySQL","MongoDB","Framer Motion"
  ];

  return (
    <section
      id="about"
      className="relative w-full py-16 md:py-24 px-8 md:px-16 bg-gray-50 dark:bg-gray-900"
      aria-labelledby="about-title"
    >
      {/* Accent / halo très subtil */}
      <div className="pointer-events-none absolute inset-0 opacity-20 dark:opacity-25"
           style={{ background:
             "radial-gradient(60rem 30rem at 10% 0%, rgba(59,130,246,.18), transparent 60%), radial-gradient(50rem 25rem at 90% 10%, rgba(16,185,129,.18), transparent 60%)" }}
      />

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        {/* Colonne image */}
        <motion.div
          className="order-2 md:order-1"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="rounded-lg overflow-hidden shadow-xl ring-1 ring-black/5 dark:ring-white/10">
            <img
              src={Photo}
              alt="Portrait / illustration de Boubacar Diallo"
              className="w-full h-[22rem] md:h-[28rem] object-cover"
            />
          </div>

          {/* Infos rapides */}
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-500/10 text-blue-700 dark:text-blue-300">
              <MapPin size={16}/> Conakry, Guinée
            </span>
            <a href="mailto:ton.email@exemple.com"
               className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-teal-500/10 text-teal-700 dark:text-teal-300 hover:underline">
              <Mail size={16}/> Me contacter
            </a>
            <a href="https://github.com/ton-github" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gray-900/5 dark:bg-white/5 hover:underline">
              <Github size={16}/> GitHub
            </a>
            <a href="https://linkedin.com/in/ton-linkedin" target="_blank" rel="noreferrer"
               className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gray-900/5 dark:bg-white/5 hover:underline">
              <Linkedin size={16}/> LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Colonne texte */}
        <motion.div
          className="order-1 md:order-2"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <h2 id="about-title"
              className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
            À propos de moi
          </h2>

          <p className="mt-4 text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            Développeur web <span className="font-semibold">fullstack</span>, je conçois des
            interfaces modernes et des API performantes. J’aime transformer les idées en
            produits concrets : <span className="font-medium">simples, rapides et utiles</span>.
            Curieux et rigoureux, je fais évoluer mes projets avec les meilleures pratiques.
          </p>

          {/* Points clés */}
          <ul className="mt-6 space-y-3 text-gray-700 dark:text-gray-300">
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-blue-500" />
              <span>Front-end : React, Tailwind, animations Framer Motion.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />
              <span>Back-end : Node.js, Express, REST API, bases de données SQL/NoSQL.</span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-cyan-500" />
              <span>Qualité : Git, composants réutilisables, accessibilité et performance.</span>
            </li>
          </ul>

          {/* Skills badges */}
          <div className="mt-6 flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s}
                className="text-sm px-3 py-1 rounded-md border border-gray-200 dark:border-white/10
                           bg-white/60 dark:bg-white/5 text-gray-800 dark:text-gray-200">
                {s}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/assets/MonCV.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md font-semibold text-white
                         bg-gradient-to-r from-blue-600 to-emerald-500 shadow-md hover:shadow-lg
                         transition-all duration-300"
            >
              <Download size={18}/> Télécharger mon CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md font-semibold
                         text-gray-900 dark:text-gray-100 border-2 border-blue-500 dark:border-teal-400
                         hover:border-emerald-400 hover:text-emerald-500 transition-all duration-300"
            >
              <Mail size={18}/> Me contacter
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
