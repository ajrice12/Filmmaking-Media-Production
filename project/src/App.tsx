import { useState } from 'react';
import { Film } from 'lucide-react';
import Hero from './components/Hero';
import Reel from './components/Reel';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Resume from './components/Resume';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-black text-ivory">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <button
            onClick={() => setActiveSection('home')}
            className="text-2xl font-cinzel text-gold tracking-wider"
          >
            AR
          </button>
          <div className="flex gap-8">
            {['home', 'reel', 'projects', 'resume', 'about', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`text-sm uppercase tracking-widest transition-colors ${
                  activeSection === section
                    ? 'text-gold'
                    : 'text-ivory/70 hover:text-ivory'
                }`}
              >
                {section}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {activeSection === 'home' && <Hero onNavigate={setActiveSection} />}
        {activeSection === 'reel' && <Reel />}
        {activeSection === 'projects' && <Projects />}
        {activeSection === 'resume' && <Resume />}
        {activeSection === 'about' && <About />}
        {activeSection === 'contact' && <Contact />}
      </main>

      <footer className="border-t border-gold/20 py-8 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center items-center gap-3 mb-2">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50"></div>
            <Film className="w-5 h-5 text-gold" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50"></div>
          </div>
          <p className="text-ivory/50 text-sm tracking-wider">
            © 2025 Austin Rice. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
