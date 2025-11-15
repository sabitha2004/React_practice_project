import Customnavbar from "./components/Customnavbar";
import Home from "./components/Home";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Team from "./components/Team";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Customnavbar />
      <Home />
      <Services />
      <Portfolio />
      <About />
      <Team />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
