import { Film, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Second Chance',
    role: 'Screenwriter, Lead Actor',
    description: 'A comedy short that premiered at the Ampersand Film Festival, exploring themes of redemption and second opportunities.',
    videoUrl: 'Up-K3fw2IJ0',
    thumbnail: 'https://img.youtube.com/vi/Up-K3fw2IJ0/maxresdefault.jpg',
  },
  {
    id: 2,
    title: 'Interns First Day',
    role: 'Director, Cinematographer, Screenwriter',
    description: 'A corporate narrative film following the first day of a new intern at CSG. My largest production to date, blending storytelling with brand introduction.',
    videoUrl: 'https://1drv.ms/v/c/305cb6fc3d35c9e4/EVc97psOB_NArDaGCURGDc8BE2Kq7jXsdk7H_s-PrAEDwg?e=6cWuB2',
    thumbnail: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    isOneDrive: true,
  },
  {
    id: 3,
    title: 'Dream On',
    role: 'Lead Actor',
    description: 'A student film that premiered at the Ampersand Film Festival, exploring the intersection of ambition and reality.',
    videoUrl: 'IxG8x4jdCj4',
    thumbnail: 'https://img.youtube.com/vi/IxG8x4jdCj4/maxresdefault.jpg',
  },
];

function Projects() {
  return (
    <section className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold"></div>
            <div className="w-2 h-2 rotate-45 border border-gold"></div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold"></div>
          </div>
          <h2 className="font-cinzel text-5xl md:text-6xl text-ivory mb-4">
            Selected Works
          </h2>
          <p className="text-ivory/70 text-lg italic">
            Crafted with precision and passion
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative bg-gradient-to-br from-zinc-900 to-black border border-gold/20 overflow-hidden hover:border-gold/60 transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-video overflow-hidden relative">
                {project.videoUrl ? (
                  <a
                    href={project.isOneDrive ? project.videoUrl : `https://www.youtube.com/watch?v=${project.videoUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-full relative group/video"
                  >
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 border-2 border-gold rounded-full flex items-center justify-center bg-black/80 backdrop-blur-sm group-hover/video:scale-110 transition-transform">
                        <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-gold border-b-8 border-b-transparent ml-1"></div>
                      </div>
                    </div>
                  </a>
                ) : (
                  <>
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 border-2 border-gold rounded-full flex items-center justify-center bg-black/50 backdrop-blur-sm">
                        <Film className="w-8 h-8 text-gold" />
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-px bg-gold"></div>
                  <span className="text-gold/70 text-xs uppercase tracking-widest">
                    {project.role}
                  </span>
                </div>

                <h3 className="font-cinzel text-2xl text-ivory mb-3 group-hover:text-gold transition-colors">
                  {project.title}
                </h3>

                <p className="text-ivory/70 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {!project.videoUrl && (
                  <button className="flex items-center gap-2 text-gold text-sm uppercase tracking-wider hover:gap-3 transition-all">
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-gold/50"></div>
              <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-gold/50"></div>
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-gold/50"></div>
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-gold/50"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
