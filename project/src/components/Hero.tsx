import { Play, FileText, ChevronDown } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black"></div>

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div className="mb-8">
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold"></div>
            <div className="w-2 h-2 rotate-45 border border-gold"></div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold"></div>
          </div>
        </div>

        <h1 className="font-cinzel text-6xl md:text-8xl mb-4 text-ivory tracking-wide">
          Austin Rice
        </h1>

        <div className="flex justify-center items-center gap-3 mb-8">
          <div className="h-px w-8 bg-gold/50"></div>
          <p className="text-gold text-lg md:text-xl tracking-widest uppercase">
            Filmmaker | Data Scientist | Athlete
          </p>
          <div className="h-px w-8 bg-gold/50"></div>
        </div>

        <p className="font-serif text-2xl md:text-4xl text-ivory/90 italic mb-16 leading-relaxed">
          Stories with heart.<br />Images with intention.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button
            onClick={() => onNavigate('reel')}
            className="group relative px-10 py-4 bg-gold text-black font-bold uppercase tracking-widest text-sm overflow-hidden transition-all hover:scale-105"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gold to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center gap-3">
              <Play className="w-5 h-5" />
              Watch My Reel
            </div>
          </button>

          <button
            onClick={() => onNavigate('resume')}
            className="group px-10 py-4 border-2 border-ivory/30 text-ivory font-bold uppercase tracking-widest text-sm hover:border-gold hover:text-gold transition-all"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5" />
              View Resume
            </div>
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-gold/50" />
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-50"></div>
    </section>
  );
}

export default Hero;
