// import { useState } from "react"
// import { HiOutlineMail } from "react-icons/hi"
// import { FiPhone } from "react-icons/fi"
// import { GoLocation } from "react-icons/go"
// import { MdSend } from "react-icons/md"

// export default function Contact() {
//   const [darkMode] = useState(false)
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     subject: "",
//     message: "",
//   })
//   const [submitted, setSubmitted] = useState(false)

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value })
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     console.log("Formulaire envoyé :", form)
//     setSubmitted(true)
//     setForm({ name: "", email: "", subject: "", message: "" })
//     setTimeout(() => setSubmitted(false), 3000)
//   }

//   return (
//     <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"} min-h-screen p-10 transition`}>
      
//       {/* Titre */}
//       <h1 className="text-4xl font-bold text-center mb-12 flex items-center justify-center gap-3">
//         📬 Mes Contacts
//       </h1>

//       <div className="flex flex-col lg:flex-row gap-12">
//         {/* Formulaire */}
//         <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg transition">
//           <h2 className="text-2xl font-semibold mb-6">Envoyer un message</h2>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="relative">
//               <HiOutlineMail className="absolute left-3 top-3 text-gray-400" size={20} />
//               <input
//                 type="text"
//                 name="name"
//                 value={form.name}
//                 onChange={handleChange}
//                 placeholder="Nom complet"
//                 required
//                 className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//               />
//             </div>
//             <div className="relative">
//               <HiOutlineMail className="absolute left-3 top-3 text-gray-400" size={20} />
//               <input
//                 type="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 placeholder="Email"
//                 required
//                 className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//               />
//             </div>
//             <div className="relative">
//               <input
//                 type="text"
//                 name="subject"
//                 value={form.subject}
//                 onChange={handleChange}
//                 placeholder="Sujet"
//                 required
//                 className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//               />
//             </div>
//             <div className="relative">
//               <textarea
//                 name="message"
//                 value={form.message}
//                 onChange={handleChange}
//                 placeholder="Votre message"
//                 required
//                 rows={5}
//                 className="w-full pl-4 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
//               />
//             </div>
//             <button
//               type="submit"
//               className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
//             >
//               <MdSend size={20} /> Envoyer
//             </button>
//             {submitted && (
//               <p className="text-green-500 mt-2 text-center">Message envoyé avec succès !</p>
//             )}
//           </form>
//         </div>

//         {/* Moyens de contact */}
//         <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg transition">
//           <h2 className="text-2xl font-semibold mb-6">Mes Informations</h2>
//           <div className="space-y-4">
//             <div className="flex items-center gap-3">
//               <HiOutlineMail size={24} className="text-blue-500" />
//               <span>email@example.com</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <FiPhone size={24} className="text-green-500" />
//               <span>+224 00 00 00 00</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <GoLocation size={24} className="text-red-500" />
//               <span>Conakry, Guinée</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }



import { useState } from "react"
import { Mail, User, MessageSquare, Phone, FileText } from "lucide-react"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Textarea } from "../components/ui/textarea"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Message envoyé avec succès ✅")
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-300 px-12 py-14">
      <div className="grid grid-cols-1 md:grid-cols-[450px_auto] w-full max-w-7xl shadow-2xl rounded-2xl overflow-hidden">
        
        {/* Message côté gauche */}
        <div className=" bg-gradient-to-r from-green-400 via-teal-400 to-blue-400 p-12 flex flex-col justify-center text-white">
          <h1 className="text-5xl font-bold mb-6">Contactez-moi</h1>
          <p className="text-xl mb-6">
            Vous avez une idée de projet, une question ou juste envie d’échanger ?  
            Remplissez le formulaire et je vous répondrai rapidement.
          </p>
          <p className="text-base opacity-80">
            Disponible pour collaborations, missions freelance et opportunités professionnelles.
          </p>
        </div>

        {/* Formulaire côté droit */}
        <div className=" bg-white dark:bg-gray-800 p-12 flex flex-col justify-center">
          <h2 className="text-3xl text-center font-bold mb-6 text-gray-800 dark:text-gray-200">
            FORMULAIRE DE CONTACT
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Nom et Email côte à côte */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="relative">
                <User className="absolute left-6 top-6 text-gray-400" size={30} />
                <Input
                  type="text"
                  name="name"
                  placeholder="Votre nom"
                  value={formData.name}
                  onChange={handleChange}
                  className="pl-16 py-9 text-lg dark:bg-gray-700 dark:text-white rounded-xl"
                  required
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-6 top-6 text-gray-400" size={30} />
                <Input
                  type="email"
                  name="email"
                  placeholder="Votre email"
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-16 py-9 text-lg dark:bg-gray-700 dark:text-white rounded-xl"
                  required
                />
              </div>
            </div>

            {/* Téléphone et Sujet côte à côte */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="relative">
                <Phone className="absolute left-6 top-6 text-gray-400" size={30} />
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Votre numéro de téléphone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="pl-16 py-9 text-lg dark:bg-gray-700 dark:text-white rounded-xl"
                  required
                />
              </div>
              <div className="relative">
                <FileText className="absolute left-6 top-6 text-gray-400" size={30} />
                <Input
                  type="text"
                  name="subject"
                  placeholder="Sujet"
                  value={formData.subject}
                  onChange={handleChange}
                  className="pl-16 py-9 text-lg dark:bg-gray-700 dark:text-white rounded-xl"
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div className="relative">
              <MessageSquare className="absolute left-7 top-7 text-gray-400" size={40} />
              <Textarea
                name="message"
                placeholder="Votre message"
                value={formData.message}
                onChange={handleChange}
                className="pl-20 py-7 text-lg dark:bg-gray-700 dark:text-white rounded-xl"
                required
              />
            </div>

            {/* Bouton */}
            <Button
              type="submit"
              className="w-full py-8 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-lg transition"
            >
              Envoyer
            </Button>
          </form>
        </div>
      </div>
    </div>

  )
}


