import { Code2, Database, Palette, User, Target, Clock, GraduationCap, Briefcase, BookOpen, Network, Shield, Trophy, Zap, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const skills = [
    {
      name: 'Frontend Development',
      icon: Code2,
      description: 'React, JavaScript, TypeScript, Tailwind CSS, Bootstrap, Next.js',
      color: 'from-[#EA7200] to-[#FFB800]'
    },
    {
      name: 'Mobile Developer',
      icon: Palette,
      description: 'Dart, Flutter, Firebase',
      color: 'from-[#EA7200] to-[#FFB800]'
    },
    {
      name: 'IT Support & Help Desk',
      icon: Shield,
      description: 'Windows Troubleshooting, Technical Support, System Maintenance, User Assistance',
      color: 'from-[#EA7200] to-[#FFB800]'
    },
    {
      name: 'Networking & Infrastructure',
      icon: Network,
      description: 'Cisco Packet Tracer, Windows Server, Active Directory, DNS, DHCP, VMware',
      color: 'from-[#EA7200] to-[#FFB800]'
    },
  ];

  const experiences = [
    { 
      year: '2022-2023', 
      title: 'Frontend Development Intern', 
      company: 'Future solutions for information technology.',
      description: 'Developed and maintained multiple responsive websites and dashboards using Nuxt.js, JavaScript, Bootstrap and modern CSS frameworks. Built and deployed 4+ projects for clients in e-commerce, education, and portfolio sectors.'
    },
    { 
      year: '2022-2023', 
      title: 'Coach and teacher', 
      company: 'Future solutions for information technology.',
      description: 'Coached and taught frontend development to students, helping them build responsive websites and dashboards using Nuxt.js, JavaScript, Bootstrap and modern CSS frameworks.'
    },
    { 
      year: '2023', 
      title: 'Frontend Developer & Mobile Developer', 
      company: 'Freelance / Remote',
      description: 'Developed and maintained multiple responsive websites and dashboards using React.js, Nuxt.js, JavaScript, and modern CSS frameworks. Built and deployed 4+ projects for clients in e-commerce, education, and portfolio sectors.'
    },
    { 
      year: '2025-2026-present', 
      title: 'IT Support Specialist', 
      company: 'Alchamaa Intellectual Properties',
      description: 'Entering and attaching certificates to the system (company portal); providing technical support and troubleshooting issues related to Windows systems, networks, and user-related matters; assisting with system maintenance, user training, and IT infrastructure support.'
    },
  ];

export const About = () => {
  const { theme } = useTheme();
  const [headerRef, headerVisible] = useScrollAnimation(0.1);
  const [skillsRef, skillsVisible] = useScrollAnimation(0.1);
  const [experienceRef, experienceVisible] = useScrollAnimation(0.1);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentSkillSlide, setCurrentSkillSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % experiences.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + experiences.length) % experiences.length);
  };

  const nextSkillSlide = () => {
    setCurrentSkillSlide((prev) => (prev + 1) % skills.length);
  };

  // Auto-slide every 5 seconds for experience
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Auto-slide every 3 seconds for skills (mobile only)
  useEffect(() => {
    const interval = setInterval(() => {
      nextSkillSlide();
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="relative py-16 sm:py-20 lg:py-24 bg-zugara-cream dark:bg-zugara-dark transition-colors duration-500 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-zugara-green/20 via-zugara-orange/10 to-zugara-brown/20 dark:from-zugara-green/10 dark:via-zugara-orange/5 dark:to-zugara-brown/10 rounded-full blur-xl md:blur-3xl animate-blob"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-zugara-brown/20 via-zugara-green/10 to-zugara-orange/20 dark:from-zugara-brown/10 dark:via-zugara-green/5 dark:to-zugara-orange/10 rounded-full blur-xl md:blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/3 w-40 h-40 md:w-64 md:h-64 bg-gradient-to-r from-zugara-orange/10 to-zugara-brown/10 dark:from-zugara-orange/5 dark:to-zugara-brown/5 rounded-full blur-lg md:blur-2xl animate-blob animation-delay-4000"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={headerRef} className={`text-center mb-12 sm:mb-16 lg:mb-20 ${headerVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-zugara-green/10 to-zugara-orange/10 dark:from-zugara-green/10 dark:to-zugara-orange/10 rounded-full border border-zugara-green/30 dark:border-zugara-orange/30">
            <User className="w-4 h-4 text-zugara-green dark:text-zugara-orange" />
            <span className="text-sm font-medium text-zugara-green dark:text-zugara-orange">
              About Me
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-zugara-dark dark:text-zugara-cream">
            Let Me <span className="bg-gradient-to-r from-zugara-green via-zugara-orange to-zugara-brown dark:from-zugara-green dark:via-zugara-orange dark:to-zugara-brown bg-clip-text text-transparent">Introduce</span> Myself
          </h2>

          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-zugara-green to-zugara-orange mx-auto mb-6 sm:mb-8"></div>
          
          <p className="text-base sm:text-lg text-zugara-brown dark:text-zugara-cream/80 max-w-5xl mx-auto leading-relaxed">
            I'm Mohamed Firas Alfarra, IT Support / Help Desk-focused Computer Science graduate with hands-on experience in Windows troubleshooting, networking,
            Cisco Packet Tracer, Windows Server, Active Directory, DNS, DHCP, and VMware.
            I also have 3+ years of professional experience in Front-End Development and UI/UX, working with React.js, Vue.js, Nuxt.js, Flutter, and modern web technologies.
             This background has strengthened my problem-solving skills, attention to detail, and ability to understand and support users from both technical and practical perspectives.
            Currently seeking opportunities in IT Support or Junior IT roles where I can apply my networking and systems knowledge while continuing
            to grow professionally in IT infrastructure and technical support.
          </p>
        </div>

        {/* Skills Section */}
        <div ref={skillsRef} className={`mt-16 sm:mt-20 ${skillsVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-zugara-green/10 to-zugara-orange/10 dark:from-zugara-green/10 dark:to-zugara-orange/10 rounded-full border border-zugara-green/30 dark:border-zugara-orange/30">
              <Zap className="w-4 h-4 text-zugara-green dark:text-zugara-orange" />
              <span className="text-sm font-medium text-zugara-green dark:text-zugara-orange">
                My Skills
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-zugara-dark dark:text-zugara-cream mb-4">
              Technical <span className="bg-gradient-to-r from-zugara-green to-zugara-orange dark:from-zugara-green dark:to-zugara-orange bg-clip-text text-transparent">Expertise</span>
            </h3>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-zugara-green to-zugara-orange mx-auto"></div>
          </div>

          {/* Mobile Carousel */}
          <div className="sm:hidden overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSkillSlide * 100}%)` }}
            >
              {skills.map((skill, index) => (
                <div key={skill.name} className="w-full flex-shrink-0 px-2">
                  <div
                    className="group relative p-6 bg-white/70 dark:bg-zugara-dark/70 backdrop-blur-sm rounded-2xl border border-zugara-brown/30 dark:border-zugara-orange/30 hover:border-zugara-green/50 dark:hover:border-zugara-orange/50 hover:shadow-2xl transition-all duration-500 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#EA7200]/10 to-[#FFB800]/10 opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                    <div className="relative z-10 w-16 h-16 icon-btn-colored rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                      <skill.icon className="text-white w-8 h-8" />
                    </div>
                    <div className="relative z-10 text-center">
                      <h3 className="text-lg font-bold mb-2 text-zugara-dark dark:text-zugara-cream group-hover:text-zugara-green dark:group-hover:text-zugara-orange transition-colors">
                        {skill.name}
                      </h3>
                      <p className="text-sm text-zugara-brown dark:text-zugara-cream/80 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EA7200] to-[#FFB800] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                  </div>
                </div>
              ))}
            </div>
            {/* Dots for mobile */}
            <div className="flex justify-center gap-2 mt-6">
              {skills.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSkillSlide(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    currentSkillSlide === index
                      ? 'w-8 bg-gradient-to-r from-zugara-green to-zugara-orange'
                      : 'w-3 bg-zugara-brown/30 dark:bg-zugara-orange/30 hover:bg-zugara-green dark:hover:bg-zugara-orange'
                  }`}
                  aria-label={`Go to skill ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Grid */}
          <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="group relative p-6 bg-white/70 dark:bg-zugara-dark/70 backdrop-blur-sm rounded-2xl border border-zugara-brown/30 dark:border-zugara-orange/30 hover:border-zugara-green/50 dark:hover:border-zugara-orange/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#EA7200]/10 to-[#FFB800]/10 opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
                <div className="relative z-10 w-16 h-16 icon-btn-colored rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <skill.icon className="text-white w-8 h-8" />
                </div>
                <div className="relative z-10 text-center">
                  <h3 className="text-lg font-bold mb-2 text-zugara-dark dark:text-zugara-cream group-hover:text-zugara-green dark:group-hover:text-zugara-orange transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-zugara-brown dark:text-zugara-cream/80 leading-relaxed">
                    {skill.description}
                  </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EA7200] to-[#FFB800] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Section */}
        <div ref={experienceRef} className={`mt-16 sm:mt-20 ${experienceVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-zugara-orange/10 to-zugara-brown/10 dark:from-zugara-orange/10 dark:to-zugara-brown/10 rounded-full border border-zugara-orange/30 dark:border-zugara-brown/30">
              <Trophy className="w-4 h-4 text-zugara-orange dark:text-zugara-brown" />
              <span className="text-sm font-medium text-zugara-orange dark:text-zugara-brown">
                My Journey
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-zugara-dark dark:text-zugara-cream mb-4">
              Work <span className="bg-gradient-to-r from-zugara-orange to-zugara-brown dark:from-zugara-orange dark:to-zugara-brown bg-clip-text text-transparent">Experience</span>
            </h3>
            <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-zugara-orange to-zugara-brown mx-auto"></div>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {experiences.map((exp, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-2">
                    <div className="group p-6 sm:p-8 bg-white/70 dark:bg-zugara-dark/70 backdrop-blur-sm rounded-2xl border border-zugara-brown/30 dark:border-zugara-orange/30 hover:border-zugara-orange/50 dark:hover:border-zugara-brown/50 hover:shadow-2xl transition-all duration-500 max-w-4xl mx-auto">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-6">
                        <div className="flex-1">
                          <div className="inline-block px-4 py-2 bg-gradient-to-r from-zugara-orange/20 to-zugara-brown/20 dark:from-zugara-orange/20 dark:to-zugara-brown/20 rounded-full border border-zugara-orange/50 dark:border-zugara-brown/50 mb-4">
                            <span className="text-sm font-semibold text-zugara-orange dark:text-zugara-brown">{exp.year}</span>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-bold text-zugara-dark dark:text-zugara-cream mb-2 group-hover:text-zugara-orange dark:group-hover:text-zugara-brown transition-colors">{exp.title}</h3>
                          <div className="text-base font-medium text-zugara-brown dark:text-zugara-cream/80 mb-3">{exp.company}</div>
                        </div>
                        <div className="w-14 h-14 bg-gradient-to-r from-zugara-orange/20 to-zugara-brown/20 dark:from-zugara-orange/20 dark:to-zugara-brown/20 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <Briefcase className="w-7 h-7 text-zugara-orange dark:text-zugara-brown" />
                        </div>
                      </div>
                      <p className="text-zugara-brown dark:text-zugara-cream/80 text-base leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={prevSlide}
                className="btn-primary icon-btn-circle"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                {experiences.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-3 rounded-full transition-all duration-300 ${
                      currentSlide === index
                        ? 'w-8 bg-gradient-to-r from-zugara-orange to-zugara-brown'
                        : 'w-3 bg-zugara-brown/30 dark:bg-zugara-orange/30 hover:bg-zugara-orange dark:hover:bg-zugara-brown'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={nextSlide}
                className="btn-primary icon-btn-circle"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(20px, -30px) scale(1.1); }
          66% { transform: translate(-10px, 10px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @media (max-width: 320px) {
          .text-3xl {
            font-size: 1.75rem;
          }
          .px-4 {
            padding-left: 1rem;
            padding-right: 1rem;
          }
        }
      `}</style>
    </section>
  );
};