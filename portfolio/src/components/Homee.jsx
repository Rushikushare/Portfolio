
import '../App.css';
import Hero from '../Pages/Hero';
import About from '../Pages/About';
import Projects from '../Pages/Projects';
import Skills from '../Pages/Skills';
import Navbar from './Navbar';
import Contact from '../Pages/Contact';

function Homee() {
  return (
    <div>
      <Navbar/>
       <Hero/>
       <About/>
       <Projects/>
       <Skills/>
       <Contact/>
    </div>
  );
}

export default Homee;
