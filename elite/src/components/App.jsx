import { Navbar } from "./Navbar.jsx";
import { Hero } from "./hero.jsx";
import { About } from "./about.jsx";
import { Contact } from "./contact.jsx";
import {Routes, Route} from "react-router-dom";

function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    </>
  );
}

export default App;
