import { Heart, Github, Linkedin, Instagram, Mail, ArrowUp, Sparkles, Code2, Palette, MapPin, Phone, ExternalLink, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNavigate, useLocation } from 'react-router-dom';
import profileImage from "../asset/222.png";

export const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentYear = new Date().getFullYear();
  const { theme } = useTheme();
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [mainContentRef, mainContentVisible] = useScrollAnimation(0.1);
  const [socialSectionRef, socialSectionVisible] = useScrollAnimation(0.1);
  const [bottomSectionRef, bottomSectionVisible] = useScrollAnimation(0.1);

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/MohamedFirasAlfarra',
      username: '@MohamedFirasAlfarra',
      borderColor: 'border-zugara-brown/30 dark:border-zugara-orange/30',
      iconColor: 'social-icon-github'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mohamedfirasalfarra',
      username: '/in/mohamedfirasalfarra',
      borderColor: 'border-zugara-blue/30 dark:border-zugara-blue/30',
      iconColor: 'social-icon-linkedin'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: 'https://www.instagram.com/code.withfiras?igsh=MW1nODFydmc2aThpOQ==',
      username: '@code.withfiras',
      borderColor: 'border-zugara-pink/30 dark:border-zugara-pink/30',
      iconColor: 'social-icon-instagram'
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      href: 'https://wa.me/963940319051',
      username: '+963940319051',
      borderColor: 'border-zugara-green/30 dark:border-zugara-green/30',
      iconColor: 'social-icon-whatsapp'
    },
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:fralfarra11@gmail.com',
      username: 'fralfarra11@gmail.com',
      borderColor: 'border-zugara-orange/30 dark:border-zugara-orange/30',
      iconColor: 'text-zugara-orange dark:text-zugara-orange group-hover:text-white'
    },
  ];

  const quickLinks = [
    { name: 'Home', href: '#home', path: '/' },
    { name: 'About', href: '#about', path: '/' },
    { name: 'Projects', href: '#projects', path: '/' },
    { name: 'Contact', href: '#contact', path: '/' },
  ];

  const services = [
    'Frontend Development',
    'Mobile Developer',
    'Responsive Web Design',
    'Web Applications',
    'Performance Optimization',
    'Code Review',
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-zugara-cream dark:bg-zugara-dark text-zugara-dark dark:text-zugara-cream transition-all duration-500">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-zugara-green/20 via-zugara-orange/10 to-zugara-brown/20 dark:from-zugara-green/10 dark:via-zugara-orange/5 dark:to-zugara-brown/10 rounded-full blur-xl md:blur-3xl animate-blob"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-zugara-brown/20 via-zugara-green/10 to-zugara-orange/20 dark:from-zugara-brown/10 dark:via-zugara-green/5 dark:to-zugara-orange/10 rounded-full blur-xl md:blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/3 w-40 h-40 md:w-64 md:h-64 bg-gradient-to-r from-zugara-orange/10 to-zugara-brown/10 dark:from-zugara-orange/5 dark:to-zugara-brown/5 rounded-full blur-lg md:blur-2xl animate-blob animation-delay-4000"></div>
      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-40 w-12 h-12 bg-white/80 dark:bg-zugara-dark/80 backdrop-blur-sm border border-zugara-brown/30 dark:border-zugara-orange/30 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5 text-zugara-brown dark:text-zugara-cream/80 group-hover:text-zugara-green dark:group-hover:text-zugara-orange transition-colors" />
      </button>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={mainContentRef} className={`grid lg:grid-cols-3 gap-8 lg:gap-12 py-10 sm:py-12 lg:py-16 ${mainContentVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="lg:col-span-2">
            <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8">
              <div className="flex-1 w-full">
                <div className="flex items-center gap-3 mb-5 sm:mb-6">
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-zugara-orange to-zugara-brown rounded-full blur-sm opacity-50 animate-pulse"></div>
                    <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-zugara-orange">
                      <img
                        src={profileImage}
                        alt="Mohamed Firas"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-zugara-green via-zugara-orange to-zugara-brown dark:from-zugara-green dark:via-zugara-orange dark:to-zugara-brown bg-clip-text text-transparent">
                      Mohamed Firas Alfarra
                    </h3>
                    <p className="text-xs sm:text-sm text-zugara-brown dark:text-zugara-cream/80 mt-1">
                      Frontend Developer & Mobile Developer
                    </p>
                  </div>
                </div>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-r from-zugara-green/10 to-zugara-orange/10 dark:from-zugara-green/10 dark:to-zugara-orange/10 rounded-lg flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-zugara-green dark:text-zugara-orange" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm text-zugara-brown dark:text-zugara-cream/80">Email</div>
                      <a href="mailto:fralfarra11@gmail.com" className="font-medium text-sm sm:text-base text-zugara-dark dark:text-zugara-cream hover:text-zugara-green dark:hover:text-zugara-orange transition-colors truncate block">
                        fralfarra11@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-r from-zugara-green/10 to-zugara-orange/10 dark:from-zugara-green/10 dark:to-zugara-orange/10 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-zugara-green dark:text-zugara-orange" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm text-zugara-brown dark:text-zugara-cream/80">Location</div>
                      <div className="font-medium text-sm sm:text-base text-zugara-dark dark:text-zugara-cream">Syria - Damascus</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 w-full">
                <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 pb-2 sm:pb-3 border-b border-zugara-brown/30 dark:border-zugara-orange/30 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-zugara-green dark:text-zugara-orange" />
                  Services
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  {services.map((service, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-3 py-2 sm:px-3 sm:py-2 bg-white/50 dark:bg-zugara-dark/50 backdrop-blur-sm rounded-lg border border-zugara-brown/30 dark:border-zugara-orange/30 hover:border-zugara-green/50 dark:hover:border-zugara-orange/50 transition-all duration-300"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-zugara-green to-zugara-orange rounded-full shrink-0"></div>
                      <span className="text-xs sm:text-sm text-zugara-brown dark:text-zugara-cream/80">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full">
            <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6 pb-2 sm:pb-3 border-b border-zugara-brown/30 dark:border-zugara-orange/30 flex items-center gap-2">
              <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-zugara-green dark:text-zugara-orange" />
              Quick Links
            </h4>
            <div className="space-y-2 sm:space-y-3">
              {quickLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => {
                    if (location.pathname !== link.path) {
                      navigate(link.path);
                      setTimeout(() => {
                        const element = document.querySelector(link.href);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }, 100);
                    } else {
                      const element = document.querySelector(link.href);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }
                  }}
                  className="group w-full flex items-center justify-between p-2.5 sm:p-3 rounded-xl bg-white/50 dark:bg-zugara-dark/50 backdrop-blur-sm border border-zugara-brown/30 dark:border-zugara-orange/30 hover:border-zugara-green/50 dark:hover:border-zugara-orange/50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="font-medium text-sm sm:text-base text-zugara-dark dark:text-zugara-cream group-hover:text-zugara-green dark:group-hover:text-zugara-orange transition-colors">
                      {link.name}
                    </span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zugara-brown dark:text-zugara-cream/80 group-hover:text-zugara-green dark:group-hover:text-zugara-orange transition-colors transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div ref={socialSectionRef} className={`py-6 sm:py-8 border-t border-zugara-brown/30 dark:border-zugara-orange/30 ${socialSectionVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="text-center lg:text-left w-full lg:w-auto">
              <h4 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2 text-zugara-dark dark:text-zugara-cream">
                Let's Connect & Build Together
              </h4>
              <p className="text-xs sm:text-sm text-zugara-brown dark:text-zugara-cream/80">
                Follow for updates, projects, and web development insights
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 w-full lg:w-auto">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`social-icon-container social-shimmer group relative flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-xl bg-white/80 dark:bg-zugara-dark/80 backdrop-blur-sm border ${social.borderColor} transition-all duration-300 hover:scale-105 hover:shadow-lg hover:bg-white dark:hover:bg-gray-800`}
                    aria-label={social.label}
                    onMouseEnter={() => setHoveredSocial(social.label)}
                    onMouseLeave={() => setHoveredSocial(null)}
                  >
                    <div className="relative">
                      <Icon className={`w-4 h-4 sm:w-5 sm:h-5 transition-all duration-300 ${social.iconColor}`} />
                    </div>
                    <div className="hidden sm:block">
                      <div className="text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-white transition-colors">
                        {social.label}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 group-hover:text-gray-300 hidden md:block">
                        {social.username}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div ref={bottomSectionRef} className={`py-6 sm:py-8 border-t border-zugara-brown/30 dark:border-zugara-orange/30 ${bottomSectionVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="text-center md:text-left order-2 md:order-1">
              <p className="text-xs sm:text-sm text-zugara-brown dark:text-zugara-cream/80">
                © {currentYear} Mohamed Firas Alfarra. All rights reserved.
              </p>
            </div>
            <div className="flex items-center gap-2 order-3 md:order-2">
              <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 animate-pulse" />
              <p className="text-xs sm:text-sm text-zugara-brown dark:text-zugara-cream/80">
                Made with passion in Damascus, Syria
              </p>
            </div>
            <a
              href="https://wa.me/963940319051"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-container social-shimmer order-1 md:order-3 flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white dark:bg-zugara-dark border-2 border-green-500 rounded-full text-xs sm:text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 social-icon-whatsapp" />
              <span className="social-icon-whatsapp">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 dark:from-purple-600 dark:via-pink-600 dark:to-blue-600"></div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(20px, -30px) scale(1.1); }
          66% { transform: translate(-10px, 10px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }

        .animate-pulse {
          animation: pulse 2s ease-in-out infinite;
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
          .px-4 {
            padding-left: 1rem;
            padding-right: 1rem;
          }
          .gap-3 {
            gap: 0.5rem;
          }
        }

        @media (min-width: 768px) and (max-width: 1023px) {
          .lg\:grid-cols-3 {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1920px) {
          .container {
            max-width: 1440px;
          }
        }

        @media (max-width: 640px) {
          .lg\:col-span-2 {
            grid-column: span 1;
          }
        }
      `}</style>
    </footer>
  );
};
