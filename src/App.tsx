import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './Pages/Navbar';
import { Hero } from './Pages/Hero';
import { About } from './Pages/About';
import { Projects } from './Pages/Projects';
import { Contact } from './Pages/Contact';
import { Footer } from './Pages/Footer';
import { AllProjects } from './Pages/AllProjects';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-zugara-cream dark:bg-zugara-dark transition-colors duration-300">
        <Routes>
          <Route path="/" element={
            <>
              <Navbar />
              <Hero />
              <About />
              <Projects />
              <Contact />
              <Footer />
            </>
          } />
          <Route path="/all-projects" element={
            <>
              <Navbar />
              <AllProjects />
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
