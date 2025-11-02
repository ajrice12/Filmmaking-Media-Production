import { Mail, Instagram, Phone, MapPin } from 'lucide-react';

function Contact() {
  return (
    <section className="min-h-screen py-20 px-6 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-32 h-32 border-2 border-gold/10 rotate-45"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 border-2 border-gold/10 rotate-12"></div>
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-gold/30 rotate-45"></div>
      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-gold/30 rotate-45"></div>

      <div className="max-w-5xl mx-auto relative">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold"></div>
            <div className="w-3 h-3 rotate-45 border-2 border-gold"></div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold"></div>
          </div>
          <h2 className="font-cinzel text-5xl md:text-6xl text-ivory mb-6 relative">
            Get In Touch
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-1 h-3 bg-gold/40"></div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              <div className="w-1 h-1 bg-gold rotate-45"></div>
              <div className="w-1 h-1 bg-gold rotate-45"></div>
              <div className="w-1 h-1 bg-gold rotate-45"></div>
            </div>
          </h2>
          <p className="text-ivory/70 text-lg italic">
            Let's create something extraordinary together
          </p>
        </div>

        <div className="space-y-8">
          <div className="relative bg-ivory/5 border-2 border-gold/20 p-8">
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-gold/40"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-gold/40"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-gold/40"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-gold/40"></div>

            <div className="flex justify-center mb-6">
              <div className="flex items-center gap-3">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50"></div>
                <h3 className="font-cinzel text-2xl text-gold">
                  Connect With Me
                </h3>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50"></div>
              </div>
            </div>
            <div className="space-y-4 text-ivory/80 leading-relaxed">
              <p>
                I'm always excited to connect with fellow creatives, potential clients, and anyone interested in collaborating on exciting projects.
              </p>
              <p>
                The best way to reach me is via <span className="text-gold font-semibold">email or phone</span> for professional inquiries and project discussions. I respond promptly and look forward to hearing about your ideas!
              </p>
              <p>
                You can also follow along on Instagram and TikTok to see what I'm up to. Whether you have a project in mind or just want to chat, don't hesitate to get in touch!
              </p>
            </div>
          </div>

          <div>
            <div className="flex justify-center items-center gap-3 mb-6">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-gold/50"></div>
              <div className="w-2 h-2 rotate-45 border border-gold/50"></div>
              <h3 className="font-cinzel text-2xl text-gold">
                Contact Information
              </h3>
              <div className="w-2 h-2 rotate-45 border border-gold/50"></div>
              <div className="h-px w-8 bg-gradient-to-l from-transparent to-gold/50"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="relative bg-ivory/5 border-2 border-gold/20 p-6 hover:border-gold/40 transition-all hover:shadow-lg hover:shadow-gold/10 group">
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-gold/30"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-gold/30"></div>
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-14 h-14 border-2 border-gold/30 flex items-center justify-center rotate-45 group-hover:border-gold/60 transition-colors">
                    <Mail className="w-6 h-6 text-gold -rotate-45" />
                  </div>
                  <div>
                    <p className="text-ivory/60 text-sm uppercase tracking-widest mb-2 font-cinzel">Email</p>
                    <a href="mailto:riceaustin4@gmail.com" className="text-ivory hover:text-gold transition-colors text-lg">
                      riceaustin4@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative bg-ivory/5 border-2 border-gold/20 p-6 hover:border-gold/40 transition-all hover:shadow-lg hover:shadow-gold/10 group">
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-gold/30"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-gold/30"></div>
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-14 h-14 border-2 border-gold/30 flex items-center justify-center rotate-45 group-hover:border-gold/60 transition-colors">
                    <Phone className="w-6 h-6 text-gold -rotate-45" />
                  </div>
                  <div>
                    <p className="text-ivory/60 text-sm uppercase tracking-widest mb-2 font-cinzel">Phone</p>
                    <a href="tel:703-867-0326" className="text-ivory hover:text-gold transition-colors text-lg">
                      703-867-0326
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative bg-ivory/5 border-2 border-gold/20 p-6 hover:border-gold/40 transition-all hover:shadow-lg hover:shadow-gold/10 group">
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-gold/30"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-gold/30"></div>
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-14 h-14 border-2 border-gold/30 flex items-center justify-center rotate-45 group-hover:border-gold/60 transition-colors">
                    <MapPin className="w-6 h-6 text-gold -rotate-45" />
                  </div>
                  <div>
                    <p className="text-ivory/60 text-sm uppercase tracking-widest mb-2 font-cinzel">Location</p>
                    <p className="text-ivory text-lg">
                      Williamsburg, VA
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative bg-ivory/5 border-2 border-gold/20 p-6 hover:border-gold/40 transition-all hover:shadow-lg hover:shadow-gold/10 group">
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-gold/30"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-gold/30"></div>
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-14 h-14 border-2 border-gold/30 flex items-center justify-center rotate-45 group-hover:border-gold/60 transition-colors">
                    <svg className="w-6 h-6 text-gold -rotate-45" viewBox="0 0 448 512" fill="currentColor">
                      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-ivory/60 text-sm uppercase tracking-widest mb-2 font-cinzel">Instagram</p>
                    <a href="https://instagram.com/austinrice132" target="_blank" rel="noopener noreferrer" className="text-ivory hover:text-gold transition-colors text-lg">
                      @austinrice132
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative bg-ivory/5 border-2 border-gold/20 p-6 hover:border-gold/40 transition-all hover:shadow-lg hover:shadow-gold/10 group">
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-gold/30"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-gold/30"></div>
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-14 h-14 border-2 border-gold/30 flex items-center justify-center rotate-45 group-hover:border-gold/60 transition-colors">
                    <svg className="w-6 h-6 text-gold -rotate-45" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-ivory/60 text-sm uppercase tracking-widest mb-2 font-cinzel">TikTok</p>
                    <a href="https://tiktok.com/@Awxsumx_AJ" target="_blank" rel="noopener noreferrer" className="text-ivory hover:text-gold transition-colors text-lg">
                      @Awxsumx_AJ
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
