import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Home, User, Briefcase, Mail, Download, Sparkles, ChevronDown, MessageCircle, Github, Linkedin, Instagram } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNavigate, useLocation } from 'react-router-dom';
import profileImage from "../asset/222.png";

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobile, setIsMobile] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = ['home', 'about', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', icon: Home },
    { name: 'About', href: '#about', icon: User },
    { name: 'Projects', href: '#projects', icon: Briefcase },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/MohamedFirasAlfarra' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohamedfirasalfarra' },
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/code.withfiras?igsh=MW1nODFydmc2aThpOQ==' },
    { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/963940319051' },
  ];

  const handleLinkClick = (href) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleDownloadCV = () => {
    window.open('/CV-MohamedFirasAlfarra.pdf', '_blank');
  };

  return (
    <>
      {isOpen && isMobile && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-xl z-40 transition-all duration-500"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-zugara-cream/95 dark:bg-zugara-dark/95 backdrop-blur-xl shadow-2xl shadow-zugara-orange/10 dark:shadow-zugara-orange/5 py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-zugara-orange to-zugara-brown rounded-full blur-sm opacity-50 animate-pulse"></div>
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-zugara-orange shadow-lg">
                  <img
                    src={profileImage}
                    alt="Mohamed Firas"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <button
                onClick={() => navigate('/')}
                className="flex flex-col"
              >
                <span className="text-base sm:text-lg md:text-xl font-bold bg-gradient-to-r from-zugara-green via-zugara-orange to-zugara-brown dark:from-zugara-green dark:via-zugara-orange dark:to-zugara-brown bg-clip-text text-transparent whitespace-nowrap">
                  Mohamed Firas
                </span>
                <span className="text-xs sm:text-sm text-zugara-brown dark:text-zugara-cream/70 font-medium tracking-wide">
                  Frontend Developer
                </span>
              </button>
            </div>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.href.substring(1);
                
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={`relative flex items-center gap-2 px-4 py-2.5 md:px-6 md:py-3 rounded-xl font-medium transition-all duration-300 group ${
                      isActive
                        ? 'text-zugara-green dark:text-zugara-orange bg-gradient-to-r from-zugara-green/10 to-zugara-orange/10 dark:from-zugara-green/10 dark:to-zugara-orange/10'
                        : 'text-zugara-brown dark:text-zugara-cream/80 hover:text-zugara-green dark:hover:text-zugara-orange'
                    }`}
                  >
                    <Icon className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} />
                    <span>{link.name}</span>
                    
                    <div className={`absolute inset-0 rounded-xl -z-10 transition-all duration-300 ${
                      isActive 
                        ? 'bg-gradient-to-r from-blue-500/10 to-cyan-500/10' 
                        : 'group-hover:bg-gradient-to-r group-hover:from-blue-500/5 group-hover:to-cyan-500/5'
                    }`}></div>
                    
                    {isActive && (
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"></div>
                    )}
                  </a>
                );
              })}

              {/* <button
                onClick={handleDownloadCV}
                className="ml-2 flex items-center gap-2 px-4 py-2.5 md:px-5 md:py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-blue-500/25 dark:shadow-blue-500/10 hover:scale-105 transition-all duration-300 group"
              >
                <Download className="w-4 h-4 group-hover:animate-bounce" />
                <span className="hidden md:inline">Download CV</span>
                <span className="md:hidden">CV</span>
              </button> */}

              <a
                href="https://wa.me/963940319051"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-container ml-2 p-2.5 md:p-3 rounded-xl bg-white dark:bg-gray-800 border-2 border-green-500 shadow-lg hover:shadow-xl transition-all duration-300 group"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 md:w-5 md:h-5 social-icon-whatsapp" />
              </a>

              <button
                onClick={toggleTheme}
                className="p-2.5 md:p-3 rounded-xl bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-800 dark:to-gray-900 hover:from-gray-200 hover:to-gray-100 dark:hover:from-gray-700 dark:hover:to-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 group"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4 md:w-5 md:h-5 text-gray-700 group-hover:rotate-12 transition-transform" />
                ) : (
                  <Sun className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 group-hover:rotate-45 transition-transform" />
                )}
              </button>
            </div>

            <div className="hidden md:flex lg:hidden items-center gap-1 sm:gap-2">
              {navLinks.slice(0, 2).map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.href.substring(1);
                
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={`p-2.5 sm:p-3 rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'text-zugara-green dark:text-zugara-orange bg-gradient-to-r from-zugara-green/10 to-zugara-orange/10 dark:from-zugara-green/10 dark:to-zugara-orange/10'
                        : 'text-zugara-brown dark:text-zugara-cream/80 hover:text-zugara-green dark:hover:text-zugara-orange hover:bg-zugara-orange/10 dark:hover:bg-zugara-orange/20'
                    }`}
                    title={link.name}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                );
              })}

              <div className="relative group">
                <button className="p-2.5 sm:p-3 rounded-xl text-zugara-brown dark:text-zugara-cream/80 hover:text-zugara-green dark:hover:text-zugara-orange hover:bg-zugara-orange/10 dark:hover:bg-zugara-orange/20 transition-all duration-300">
                  <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <div className="absolute right-0 top-full mt-2 w-36 sm:w-48 bg-zugara-cream dark:bg-zugara-dark rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border border-zugara-brown/30 dark:border-zugara-orange/30">
                  {navLinks.slice(2).map((link) => {
                    const Icon = link.icon;
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={() => handleLinkClick(link.href)}
                        className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base text-zugara-brown dark:text-zugara-cream/80 hover:text-zugara-green dark:hover:text-zugara-orange hover:bg-zugara-orange/10 dark:hover:bg-zugara-orange/20 transition-colors duration-300 first:rounded-t-xl"
                      >
                        <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span>{link.name}</span>
                      </a>
                    );
                  })}
                  <div className="border-t border-zugara-brown/30 dark:border-zugara-orange/30">
                    <a
                      href="https://wa.me/963940319051"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon-container flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base text-zugara-brown dark:text-zugara-cream/80 hover:bg-zugara-orange/10 dark:hover:bg-zugara-orange/20 transition-colors duration-300 rounded-b-xl"
                    >
                      <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4 social-icon-whatsapp" />
                      <span className="social-icon-whatsapp">WhatsApp</span>
                    </a>
                  </div>
                  <div className="border-t border-zugara-brown/30 dark:border-zugara-orange/30">
                    <div className="px-3 sm:px-4 py-2">
                      <div className="flex gap-2">
                        {socialLinks.map((social) => {
                          const Icon = social.icon;
                          return (
                            <a
                              key={social.label}
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="social-icon-container w-8 h-8 rounded-lg flex items-center justify-center bg-white dark:bg-zugara-dark/50 hover:bg-zugara-orange/10 dark:hover:bg-zugara-orange/20 transition-colors"
                              aria-label={social.label}
                            >
                              <Icon className={`w-4 h-4 ${
                                social.label === 'WhatsApp' ? 'social-icon-whatsapp' :
                                social.label === 'Instagram' ? 'social-icon-instagram' :
                                social.label === 'LinkedIn' ? 'social-icon-linkedin' :
                                social.label === 'GitHub' ? 'social-icon-github' : ''
                              }`} />
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleDownloadCV}
                className="p-2.5 sm:p-3 btn-primary rounded-xl"
                title="Download CV"
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <button
                onClick={toggleTheme}
                className="p-2.5 sm:p-3 rounded-xl bg-zugara-cream dark:bg-zugara-dark hover:bg-zugara-orange/10 dark:hover:bg-zugara-orange/20 transition-colors duration-300"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-zugara-brown" />
                ) : (
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-zugara-orange" />
                )}
              </button>
            </div>

            <div className="flex md:hidden items-center gap-1 sm:gap-2">
              <button
                onClick={toggleTheme}
                className="p-2.5 sm:p-3 rounded-xl bg-zugara-cream dark:bg-zugara-dark hover:bg-zugara-orange/10 dark:hover:bg-zugara-orange/20 transition-colors duration-300"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-zugara-brown" />
                ) : (
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-zugara-orange" />
                )}
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 sm:p-3 text-zugara-brown dark:text-zugara-cream/80 hover:text-zugara-green dark:hover:text-zugara-orange transition-colors duration-300"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`lg:hidden fixed inset-y-0 right-0 w-full max-w-xs sm:max-w-sm bg-zugara-cream/98 dark:bg-zugara-dark/98 backdrop-blur-xl shadow-2xl transform transition-all duration-500 ease-in-out z-50 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-zugara-brown/30 dark:border-zugara-orange/30 bg-gradient-to-r from-zugara-green/5 to-zugara-orange/5 dark:from-zugara-green/10 dark:to-zugara-orange/10">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-zugara-orange to-zugara-brown rounded-full blur-sm opacity-50 animate-pulse"></div>
                <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-zugara-orange">
                  <img
                    src={profileImage}
                    alt="Mohamed Firas"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <div className="font-bold text-sm sm:text-base text-zugara-dark dark:text-zugara-cream">Mohamed Firas</div>
                <div className="text-xs sm:text-sm text-zugara-brown dark:text-zugara-cream/80 font-medium">Frontend Developer</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 sm:p-2.5 rounded-xl bg-zugara-orange/10 dark:bg-zugara-orange/20 text-zugara-brown dark:text-zugara-cream/80 hover:text-zugara-green dark:hover:text-zugara-orange hover:bg-zugara-orange/20 dark:hover:bg-zugara-orange/30 transition-all duration-300"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="space-y-2 sm:space-y-3">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.href.substring(1);

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={`group flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-3.5 rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-zugara-green/15 to-zugara-orange/15 dark:from-zugara-green/15 dark:to-zugara-orange/15 text-zugara-green dark:text-zugara-orange shadow-lg shadow-zugara-orange/10'
                        : 'text-zugara-brown dark:text-zugara-cream/80 hover:text-zugara-green dark:hover:text-zugara-orange hover:bg-zugara-orange/10 dark:hover:bg-zugara-orange/20'
                    }`}
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-zugara-green to-zugara-orange shadow-md'
                        : 'bg-zugara-orange/10 dark:bg-zugara-orange/20 group-hover:bg-zugara-orange/20 dark:group-hover:bg-zugara-orange/30'
                    }`}>
                      <Icon className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${isActive ? 'text-white scale-110' : 'text-zugara-brown dark:text-zugara-cream/80 group-hover:scale-110'}`} />
                    </div>
                    <span className="font-semibold text-sm sm:text-base">{link.name}</span>
                    {isActive && (
                      <div className="ml-auto">
                        <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-gradient-to-r from-zugara-green to-zugara-orange rounded-full animate-pulse"></div>
                      </div>
                    )}
                  </a>
                );
              })}
            </div>

            <button
              onClick={() => {
                handleDownloadCV();
                setIsOpen(false);
              }}
              className="w-full mt-8 flex items-center justify-center gap-3 sm:gap-4 px-4 sm:px-6 py-3.5 sm:py-4 bg-gradient-to-r from-zugara-green to-zugara-orange text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-zugara-orange/25 hover:scale-[1.02] transition-all duration-300"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Download CV (PDF)</span>
            </button>

            <div className="mt-8 pt-6 border-t border-zugara-brown/30 dark:border-zugara-orange/30">
              <div className="text-xs sm:text-sm font-bold text-zugara-brown dark:text-zugara-cream/80 mb-4 sm:mb-5 uppercase tracking-wider">Connect With Me</div>
              <div className="grid grid-cols-4 gap-3 sm:gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon-container social-shimmer aspect-square rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg bg-white dark:bg-zugara-dark/50 border border-zugara-brown/20 dark:border-zugara-orange/20 hover:border-zugara-orange/50 dark:hover:border-zugara-orange/50"
                      aria-label={social.label}
                    >
                      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${
                        social.label === 'WhatsApp' ? 'social-icon-whatsapp' :
                        social.label === 'Instagram' ? 'social-icon-instagram' :
                        social.label === 'LinkedIn' ? 'social-icon-linkedin' :
                        social.label === 'GitHub' ? 'social-icon-github' : ''
                      }`} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </>
  );
};