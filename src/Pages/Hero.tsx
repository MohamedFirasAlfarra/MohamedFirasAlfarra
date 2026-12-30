import { ArrowDown, Download, Sparkles, Github, Linkedin, Instagram, Briefcase, Code2, Zap, User } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import profileImage from "../asset/222.png";

export const Hero = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  const fullText = "Senior Front-End Developer & IT Infrastructure Specialist";
  const typingRef = useRef({ index: 0, isDeleting: false });

  useEffect(() => {
    let interval;

    const typeNextChar = () => {
      const { index, isDeleting: deleting } = typingRef.current;

      if (!deleting) {
        if (index < fullText.length) {
          setTypedText(fullText.slice(0, index + 1));
          typingRef.current.index = index + 1;
          interval = setTimeout(typeNextChar, 50);
        } else {
          setIsTyping(false);
          setTimeout(() => {
            setIsDeleting(true);
            setIsTyping(true);
            typingRef.current.isDeleting = true;
          }, 2000);
        }
      } else {
        if (index > 0) {
          setTypedText(fullText.slice(0, index - 1));
          typingRef.current.index = index - 1;
          interval = setTimeout(typeNextChar, 30);
        } else {
          setIsDeleting(false);
          setIsTyping(true);
          typingRef.current.isDeleting = false;
          interval = setTimeout(typeNextChar, 500);
        }
      }
    };

    typeNextChar();

    return () => {
      if (interval) clearTimeout(interval);
    };
  }, []);

  const handleDownloadCV = () => {
    setIsDownloading(true);
    window.open('/CV-MohamedFirasAlfarra.pdf', '_blank');
    setTimeout(() => setIsDownloading(false), 2000);
  };

  const socialLinks = [
    { icon: Github, href: 'https://github.com/MohamedFirasAlfarra', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/mohamedfirasalfarra', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/code.withfiras?igsh=MW1nODFydmc2aThpOQ==', label: 'Instagram' },
  ];

  const stats = [
    { icon: Briefcase, value: '3+', label: 'Years Experience' },
    { icon: Code2, value: '13+', label: 'Projects Completed' },
    { icon: Zap, value: '6+', label: 'Technologies' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-zugara-cream dark:bg-zugara-dark transition-colors duration-300">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #808080 1px, transparent 1px), linear-gradient(to bottom, #808080 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Gradient Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-zugara-green/15 via-zugara-orange/10 to-zugara-brown/15 dark:from-zugara-green/10 dark:via-zugara-orange/5 dark:to-zugara-brown/10 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-zugara-brown/15 via-zugara-green/10 to-zugara-orange/15 dark:from-zugara-brown/10 dark:via-zugara-green/5 dark:to-zugara-orange/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 xl:gap-20">
          {/* Left Content */}
          <div className="flex-1 w-full text-center lg:text-left animate-fade-in-up order-2 lg:order-1 mt-10 lg:mt-0">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-3 md:mb-4 mt-8 sm:mt-10">
              <span className="bg-gradient-to-r from-zugara-green via-zugara-orange to-zugara-brown dark:from-zugara-green dark:via-zugara-orange dark:to-zugara-brown
              bg-clip-text text-transparent">
                Hi, I'm
              </span>
              <br />
              <span className="text-zugara-brown dark:text-gray-300">
                Mohamed Firas Alfarra
              </span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-4 md:mb-6 font-medium min-h-[2.5rem] sm:min-h-[3rem] md:min-h-[3.5rem]">
              <span className="bg-gradient-to-r from-zugara-green to-zugara-orange dark:from-zugara-green dark:to-zugara-orange bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(232,128,0,0.3)] dark:drop-shadow-[0_0_12px_rgba(255,136,0,0.4)]">
                {typedText}
              </span>
              <span className={`inline-block w-0.5 h-6 sm:h-7 md:h-8 bg-zugara-green dark:bg-zugara-orange ml-1 ${isTyping ? 'animate-pulse' : 'opacity-0'}`}></span>
            </p>

            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-6 md:mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Crafting high-performance, scalable web applications with 3+ years of professional experience in React.js, Next.js, and modern web technologies. Specialized in IT infrastructure, networking, and Windows Server administration.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4 justify-center lg:justify-start mb-8">
              <a
                href="#projects"
                className="btn-primary group flex items-center justify-center gap-2"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </a>

              <button
                onClick={handleDownloadCV}
                disabled={isDownloading}
                className="group flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-zugara-dark border-2 border-zugara-green dark:border-zugara-orange text-zugara-green dark:text-zugara-orange rounded-xl font-semibold hover:bg-zugara-green/10 dark:hover:bg-zugara-orange/10 hover:shadow-lg hover:shadow-zugara-green/20 dark:hover:shadow-zugara-orange/20 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <Download className={`w-4 h-4 ${isDownloading ? 'animate-bounce' : 'group-hover:animate-bounce'}`} />
                <span>{isDownloading ? 'Downloading...' : 'Download CV'}</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon-container social-shimmer group relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white dark:bg-zugara-dark border-2 border-zugara-green dark:border-zugara-orange rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110"
                    aria-label={social.label}
                  >
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${
                      social.label === 'Instagram' ? 'social-icon-instagram' :
                      social.label === 'LinkedIn' ? 'social-icon-linkedin' :
                      social.label === 'GitHub' ? 'social-icon-github' : ''
                    }`} />
                  </a>
                );
              })}
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 mt-6 sm:mt-8 pt-6 sm:pt-8 pb-4 sm:pb-0 border-t border-zugara-brown/20 dark:border-zugara-orange/20">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="flex items-center gap-2 sm:gap-3 min-w-[120px] sm:min-w-[140px]">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-zugara-green/10 dark:bg-zugara-orange/10 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-zugara-green dark:text-zugara-orange" />
                    </div>
                    <div className="text-left">
                      <div className="text-base sm:text-lg md:text-xl font-bold text-zugara-dark dark:text-zugara-cream">{stat.value}</div>
                      <div className="text-[10px] sm:text-xs md:text-sm text-zugara-brown dark:text-zugara-cream/70">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="flex-1 w-full flex justify-center lg:justify-end order-1 lg:order-last">
            <div className="relative animate-fade-in-up animation-delay-200">
              <div className="relative">
                <div className="flex-1 w-full flex justify-center lg:justify-end lg:items-center h-[500px] lg:h-[calc(100vh-100px)] mt-[35px] lg:mt-0">
                  <div className="relative w-full h-full max-w-[550px] max-h-[550px] flex items-center justify-center">
                    {/* Circular Frame with Gradient Border */}
                    <div className="relative w-[400px] h-[400px] sm:w-[450px] sm:h-[450px] md:w-[520px] md:h-[520px] rounded-full overflow-hidden shadow-2xl" style={{
                      background: 'linear-gradient(to right, #228B22, #FF8C00, #FF8C00, #228B22)',
                      padding: '4px'
                    }}>
                      <div className="relative w-full h-full rounded-full overflow-hidden bg-zugara-cream dark:bg-zugara-dark">
                        <img
                          src={profileImage}
                          alt="Mohamed Firas Alfarra - Frontend Developer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Modern Decorative Circles */}
                    <div className="absolute -top-4 -right-4 w-16 h-16 sm:w-20 sm:h-20 border-2 border-zugara-green/30 dark:border-zugara-orange/30 rounded-full animate-spin-slow"></div>
                    <div className="absolute -bottom-4 -left-4 w-12 h-12 sm:w-16 sm:h-16 border-2 border-zugara-orange/30 dark:border-zugara-green/30 rounded-full animate-spin-slow-reverse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2">
          <a
            href="#about"
            className="group flex flex-col items-center text-zugara-brown dark:text-zugara-cream/80 hover:text-zugara-green dark:hover:text-zugara-orange transition-colors"
          >
            <div className="bg-white/80 dark:bg-zugara-dark/80 backdrop-blur-sm rounded-full p-1.5 md:p-2 group-hover:scale-110 transition-transform duration-300 border border-zugara-brown/20 dark:border-zugara-orange/20">
              <ArrowDown className="w-4 h-4 md:w-6 md:h-6 animate-bounce" />
            </div>
            <span className="text-xs md:text-sm mt-1 md:mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              Scroll down
            </span>
          </a>
        </div>
      </div>
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 25s linear infinite;
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(20px, -30px) scale(1.1); }
          66% { transform: translate(-10px, 10px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }

        @media (max-width: 320px) {
          .text-3xl {
            font-size: 1.75rem;
          }
        }

        @media (min-width: 768px) and (max-width: 1023px) {
          .flex-col-reverse {
            flex-direction: column-reverse;
          }
          .mt-10 {
            margin-top: 2.5rem;
          }
        }

        @media (min-width: 1920px) {
          .xl\:text-7xl {
            font-size: 5rem;
          }
        }
      `}</style>
    </section>
  );
};
