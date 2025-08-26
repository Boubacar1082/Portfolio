import NavbarPortfolio from "./components/NavBar";
import Hero from "./pages/Acceuil";
import About from "./pages/Apropos";
import CompetencesBubbles from "./pages/Compétences";
import Contact from "./pages/Contact";

function App() {
  return (
    <div>
      <NavbarPortfolio />
      <Hero />
      <About />
      <CompetencesBubbles />
      <Contact />
    </div>
  );
}

export default App;