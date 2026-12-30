import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter, Instagram, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [headerRef, headerVisible] = useScrollAnimation(0.1);
  const [contactInfoRef, contactInfoVisible] = useScrollAnimation(0.1);
  const [formRef, formVisible] = useScrollAnimation(0.1);

  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'sending'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://formspree.io/f/mqpzjykg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (error) {
      console.error('Error sending form:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'fralfarra11@gmail.com', href: 'mailto:fralfarra11@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+963940319051', href: 'tel:+963940319051' },
    { icon: MessageCircle, label: 'WhatsApp', value: '+963940319051', href: 'https://wa.me/963940319051' },
    { icon: MapPin, label: 'Location', value: 'Syria, Damascus', href: 'https://maps.google.com/?q=Damascus,Syria' },
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/MohamedFirasAlfarra' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohamedfirasalfarra' },
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/code.withfiras?igsh=MW1nODFydmc2aThpOQ==' },
    { icon: MessageCircle, label: 'WhatsApp', href: 'https://wa.me/963940319051' },
  ];

  return (
    <section id="contact" className="relative py-20 bg-zugara-cream dark:bg-zugara-dark transition-colors duration-300 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-zugara-green/20 via-zugara-orange/10 to-zugara-brown/20 dark:from-zugara-green/10 dark:via-zugara-orange/5 dark:to-zugara-brown/10 rounded-full blur-xl md:blur-3xl animate-blob"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-zugara-brown/20 via-zugara-green/10 to-zugara-orange/20 dark:from-zugara-brown/10 dark:via-zugara-green/5 dark:to-zugara-orange/10 rounded-full blur-xl md:blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/3 w-40 h-40 md:w-64 md:h-64 bg-gradient-to-r from-zugara-orange/10 to-zugara-brown/10 dark:from-zugara-orange/5 dark:to-zugara-brown/5 rounded-full blur-lg md:blur-2xl animate-blob animation-delay-4000"></div>
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <div ref={headerRef} className={`text-center mb-16 ${headerVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-zugara-dark dark:text-zugara-cream">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-zugara-green to-zugara-orange mx-auto mb-6"></div>
          <p className="text-lg text-zugara-brown dark:text-zugara-cream/80 max-w-3xl mx-auto">
            Have a project in mind? Let's work together to bring your ideas to life
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div ref={contactInfoRef} className={`${contactInfoVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h3 className="text-2xl font-bold mb-6 text-zugara-dark dark:text-zugara-cream">
              Contact Information
            </h3>

            <div className="space-y-4 mb-8">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group relative flex items-center gap-4 p-5 bg-white dark:bg-zugara-dark/50 rounded-2xl border-2 border-zugara-brown/20 dark:border-zugara-orange/20 hover:border-zugara-orange/50 dark:hover:border-zugara-orange/50 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-zugara-orange/5 to-zugara-brown/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative w-14 h-14 icon-btn-colored rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                    <item.icon className="text-white" size={24} />
                  </div>
                  <div className="relative flex-1">
                    <p className="text-xs font-semibold text-zugara-brown dark:text-zugara-cream/70 uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-base font-bold text-zugara-dark dark:text-zugara-cream group-hover:text-zugara-orange dark:group-hover:text-zugara-orange transition-colors">{item.value}</p>
                  </div>
                  <div className="relative opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                    <div className="w-8 h-8 bg-zugara-orange/10 dark:bg-zugara-orange/20 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-zugara-orange dark:text-zugara-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mb-8">
              <h4 className="text-xl font-bold mb-4 text-zugara-dark dark:text-zugara-cream">
                Follow Me
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`social-icon-container w-12 h-12 bg-white dark:bg-zugara-dark/50 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110`}
                    aria-label={social.label}
                  >
                    <social.icon size={24} className={
                      social.label === 'WhatsApp' ? 'social-icon-whatsapp' :
                      social.label === 'Instagram' ? 'social-icon-instagram' :
                      social.label === 'LinkedIn' ? 'social-icon-linkedin' :
                      social.label === 'GitHub' ? 'social-icon-github' : ''
                    } />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div ref={formRef} className={`${formVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2 text-zugara-dark dark:text-zugara-cream">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white dark:bg-zugara-dark/50 border border-zugara-brown/30 dark:border-zugara-orange/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-zugara-green dark:focus:ring-zugara-orange text-zugara-dark dark:text-zugara-cream transition-colors"
                  placeholder="Mohamed Firas Alfarra"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2 text-zugara-dark dark:text-zugara-cream">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white dark:bg-zugara-dark/50 border border-zugara-brown/30 dark:border-zugara-orange/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-zugara-green dark:focus:ring-zugara-orange text-zugara-dark dark:text-zugara-cream transition-colors"
                  placeholder="mohamedfirasalfarra@gmail.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2 text-zugara-dark dark:text-zugara-cream">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white dark:bg-zugara-dark/50 border border-zugara-brown/30 dark:border-zugara-orange/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-zugara-green dark:focus:ring-zugara-orange text-zugara-dark dark:text-zugara-cream transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
                {status !== 'sending' && <Send size={20} />}
              </button>

              {status === 'success' && (
                <div className="p-4 bg-zugara-green/10 dark:bg-zugara-green/30 text-zugara-green dark:text-zugara-green rounded-lg text-center font-semibold">
                  Message sent successfully!
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 bg-zugara-orange/10 dark:bg-zugara-orange/30 text-zugara-orange dark:text-zugara-orange rounded-lg text-center font-semibold">
                  Failed to send message. Please try again.
                </div>
              )}
            </form>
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
      `}</style>
    </section>
  );
};
