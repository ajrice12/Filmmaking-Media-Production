function Reel() {
  return (
    <section className="min-h-screen py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold"></div>
            <div className="w-2 h-2 rotate-45 border border-gold"></div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold"></div>
          </div>
          <h2 className="font-cinzel text-5xl md:text-6xl text-ivory mb-4">
            Showreel
          </h2>
          <p className="text-ivory/70 text-lg italic">
            A collection of my finest work
          </p>
        </div>

        <div className="relative aspect-video bg-black border-4 border-gold/30 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent"></div>

          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Austin Rice Showreel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>

          <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-gold"></div>
          <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-gold"></div>
          <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-gold"></div>
          <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-gold"></div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-ivory/60 text-sm uppercase tracking-widest">
            Replace the video URL in src/components/Reel.tsx with your Vimeo or YouTube embed link
          </p>
        </div>
      </div>
    </section>
  );
}

export default Reel;
