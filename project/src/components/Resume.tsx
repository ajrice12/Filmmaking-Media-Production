import { Briefcase, GraduationCap, Award, Code, Film } from 'lucide-react';

function Resume() {
  return (
    <section className="min-h-screen py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold"></div>
            <Briefcase className="w-6 h-6 text-gold" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold"></div>
          </div>
          <h2 className="font-cinzel text-5xl md:text-6xl text-ivory mb-4">Resume & Experience</h2>
          <p className="text-ivory/70 text-lg">Filmmaker | Data Scientist | Student-Athlete</p>
        </div>

        <div className="space-y-12">
          <div className="bg-ivory/5 border border-gold/20 p-8 rounded-sm">
            <div className="flex items-start gap-4 mb-6">
              <GraduationCap className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
              <div className="w-full">
                <h3 className="font-cinzel text-2xl text-gold mb-6">Education</h3>
                <p className="text-ivory/70 mb-6">William & Mary, Williamsburg, VA | August 2022 – August 2026</p>

                <div className="mb-8 pb-8 border-b border-gold/10">
                  <h4 className="text-xl text-ivory font-semibold mb-3">
                    Bachelor of Science, Data Science
                  </h4>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• Relevant coursework: Data Structures, Linear Algebra, Calc II, Discrete Structures & Mathematics, Applied Machine Learning, Databases, Ethics in Data, Foundations in Math, Algorithms, Data Visualization</li>
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="text-xl text-ivory font-semibold mb-3">
                    Bachelor of Arts, Film & Media Studies
                  </h4>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• Relevant coursework: Intro to Screenwriting, Production, Intro to Film & Media, Ampersand Reviewer</li>
                    <li>• Clubs: We Make Filmmakers & Intermotion Film Productions</li>
                  </ul>
                </div>

              </div>
            </div>
          </div>

          <div className="bg-ivory/5 border border-gold/20 p-8 rounded-sm">
            <div className="flex items-start gap-4 mb-6">
              <Code className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-cinzel text-2xl text-gold mb-4">Skills</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="text-ivory font-semibold mb-2">Film & Production:</h4>
                    <p className="text-ivory/80">Adobe Premiere Pro, Video Editing, Acting, Screenwriting, Cinematography, Staging, Production Assistance, Shot Listing, Storyboarding, Sound Editing</p>
                  </div>
                  <div>
                    <h4 className="text-ivory font-semibold mb-2">Programming & Software:</h4>
                    <p className="text-ivory/80">Python, C++, C#, R Studio, LaTeX, Linux, Jupyter Hub, Java, JavaScript, AI Tools, HTML, Web Design, Anaconda Navigator, SQL, Microsoft Tools, Adobe Premiere Pro, Unity, KQL, AWS, Tableau</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-ivory/5 border border-gold/20 p-8 rounded-sm">
            <div className="flex items-start gap-4 mb-6">
              <Briefcase className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
              <div className="w-full">
                <h3 className="font-cinzel text-2xl text-gold mb-6">Work Experience</h3>

                <div className="mb-8 pb-8 border-b border-gold/10">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="text-xl text-ivory font-semibold">Data Scientist Intern & Media Technician</h4>
                      <p className="text-gold/90">Consulting Services Group (CSG)</p>
                    </div>
                    <span className="text-ivory/60 text-sm">May 2025 – Present</span>
                  </div>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• Designed algorithms to monitor company data logs, flag suspicious activity and report it to department heads, tracked data requested by supervisors using SQL, Python, and KQL. My work led to the discovery of foreign entities attempting to breach company security which was showcased and resolved during department meetings</li>
                    <li>• Assisted in assembling servers, deploying various pieces of hardware within the office, and observing the use of company assets through Azure/Atera to ensure company security</li>
                    <li>• Procured essential production equipment including cameras, microphones, tripods, and lighting kits, aided in creating the first media equipment guideline forms for company use</li>
                    <li>• Directed and wrote a short narrative film for CSG highlighting an intern's first day running at 12 minutes, showcasing storytelling, cinematography, and directing skills</li>
                    <li>• Developed two additional tutorial videos for newly acquired film equipment to teach new interns how to handle company supplies, received a cash bonus for media work</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="text-xl text-ivory font-semibold">Data Analyst Intern/Sales Rep</h4>
                      <p className="text-gold/90">Sprint Telecom Company</p>
                    </div>
                    <span className="text-ivory/60 text-sm">June 2021 – July 2022</span>
                  </div>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• Managed datasets of sales, ensuring data accuracy and integrity while implementing efficient data cleaning and reporting processes to support operations</li>
                    <li>• Interacted with customers, providing professional service while promoting products and driving sales, consistently meeting daily sales targets and ensuring a smooth checkout process</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-ivory/5 border border-gold/20 p-8 rounded-sm">
            <div className="flex items-start gap-4 mb-6">
              <Film className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
              <div className="w-full">
                <h3 className="font-cinzel text-2xl text-gold mb-6">Film Projects</h3>

                <div className="mb-8 pb-8 border-b border-gold/10">
                  <h4 className="text-xl text-ivory font-semibold mb-2">"Second Chance" Student Film</h4>
                  <p className="text-gold/90 mb-3">Actor, Screenwriter, & Cinematographer</p>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• Lead Actor in student film comedy which premiered at the Ampersand Film Festival</li>
                    <li>• Aided in screenwriting and storyboarding the plot, offering suggestions and inserted additional "improv" for added comedic effect & personality for the production</li>
                    <li>• Assisted in camera handling during other actor's screen time</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl text-ivory font-semibold mb-2">"Dream On" Student Film</h4>
                  <p className="text-gold/90 mb-3">Actor & Screenwriter</p>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• Lead Actor in second student thriller film, premiered at Ampersand Film Festival</li>
                    <li>• Worked with various actors to produce unique film, balanced school with tight production period, meeting deadlines</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-ivory/5 border border-gold/20 p-8 rounded-sm">
            <div className="flex items-start gap-4 mb-6">
              <Code className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
              <div className="w-full">
                <h3 className="font-cinzel text-2xl text-gold mb-6">Data Science Projects</h3>

                <div className="mb-8 pb-8 border-b border-gold/10">
                  <h4 className="text-xl text-ivory font-semibold mb-3">Alternative Exercising-Game for Mobile Devices</h4>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• Assembled a group of colleagues together to create an exercise-game for mobile devices as alternative to popular apps like Strava</li>
                    <li>• Used to encourage and reward users for running and has data tracking features to track your distance, paces, and location</li>
                  </ul>
                </div>

                <div className="mb-8 pb-8 border-b border-gold/10">
                  <h4 className="text-xl text-ivory font-semibold mb-3">Custom Search Engine</h4>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• Built a search engine prototype using hash tables and binary search trees to index and retrieve documents efficiently</li>
                    <li>• Optimized search time by implementing advanced sorting algorithms and analyzing performance with Big O notation</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl text-ivory font-semibold mb-3">GPA Trends Dashboard & Website</h4>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• Created an interactive Tableau dashboard and website to analyze the relationship between GPA and variables such as sleep, study habits, extracurricular activities, and social hours</li>
                    <li>• Presented findings to an audience of professors and classmates, effectively communicating data-driven insights and influencing academic lifestyle discussions</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-ivory/5 border border-gold/20 p-8 rounded-sm">
            <div className="flex items-start gap-4 mb-6">
              <Award className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
              <div className="w-full">
                <h3 className="font-cinzel text-2xl text-gold mb-6">Student-Athlete Experience</h3>
                <p className="text-ivory/70 mb-6">W&M Division 1 Track & Field | August 2022 – Present</p>

                <div className="mb-8 pb-8 border-b border-gold/10">
                  <h4 className="text-xl text-ivory font-semibold mb-3">Team Captain, Sprint Program</h4>
                  <p className="text-gold/90 mb-4">August 2024 – Present</p>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• Lead and mentor the sprint program under the guidance of coaching staff, fostering a culture of excellence, accountability, and mutual support among teammates</li>
                    <li>• Meticulously track and analyze performance data and race times for teammates, utilizing data-driven insights to optimize training strategies and maximize individual and team performance</li>
                    <li>• Demonstrate unwavering commitment to team success by consistently attending and supporting teammates across all track and field events, building team morale and unity</li>
                  </ul>
                </div>

                <div className="mb-8 pb-8 border-b border-gold/10">
                  <h4 className="text-xl text-ivory font-semibold mb-3">Athletic Achievements</h4>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• <span className="font-semibold text-gold/90">CAA Conference Medalist:</span> 400m Bronze Medalist, 4x400m Silver Medalist</li>
                    <li>• <span className="font-semibold text-gold/90">5x School Record Holder:</span> Indoor 400m, Outdoor 400m, 300m, Indoor 4x400m, Outdoor 4x400m</li>
                    <li>• Consistently break personal records each competitive season, demonstrating continuous improvement and dedication to athletic excellence</li>
                    <li>• Successfully defend school records against competitors, maintaining William & Mary's legacy in sprint events</li>
                    <li>• Secured minor NIL (Name, Image, Likeness) deals, representing W&M athletics with professionalism and integrity</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl text-ivory font-semibold mb-3">Skills & Impact</h4>
                  <ul className="space-y-2 text-ivory/80">
                    <li>• Balance rigorous Division 1 athletic training with demanding dual-degree academic coursework in Data Science and Film & Media Studies</li>
                    <li>• Represent William & Mary at regional and conference-level competitions, embodying the institution's values of excellence and sportsmanship</li>
                    <li>• Apply data analysis skills from academic background to track performance metrics, identify training optimization opportunities, and mentor teammates on evidence-based improvement strategies</li>
                    <li>• Serve as a role model and mentor for underclassmen athletes, demonstrating leadership both on and off the track</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Resume;
