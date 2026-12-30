import { ExternalLink, Github, Code2, Smartphone, Shield, Filter, ArrowLeft, Star, FolderOpen, Layers, Sparkles, Home } from 'lucide-react';
import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNavigate } from 'react-router-dom';
import haircutImg from "../asset/HairCut.jpg";
import sportsClubImg from "../asset/SportsClub.png";
import baddarFurnitureImg from "../asset/baddarfurniture.jpg";
import familyCareImg from "../asset/familycare.png";
import ymediaImg from "../asset/ymedia.jpg";
import devixaacademy from "../asset/devixaacademy.jpg";
import Zenomix from "../asset/Zenomix.jpg";
import BasicNetworkSetup from "../asset/BasicNetworkSetup.jpg";
import RouterConfigurationLab from "../asset/RouterConfigurationLab.jpg";
import park4NightImg from "../asset/Park4Night.png";
import ubookImg from "../asset/UBook.png";
import zugaraImg from "../asset/zugara.png";
import finanzheitImg from "../asset/finanzheit.png";

export const AllProjects = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const [headerRef, headerVisible] = useScrollAnimation(0.1);
  const [filtersRef, filtersVisible] = useScrollAnimation(0.1);
  const [projectsRef, projectsVisible] = useScrollAnimation(0.05);

  const projects = [
   {
    title: 'FINANZHEIT',
    description: 'Next.js, Prisma, Tailwind CSS | Clarity in your finances. Personalized financial advice from Bremen for individuals, families, and business owners. We organize and explain your finances.',
    image: finanzheitImg,
    tags: ['Next.js', 'Prisma', 'Tailwind CSS'],
    liveUrl: 'https://finanz-heit-bims.vercel.app/de',
    category: 'web',
    featured: true,
  },
   {
    title: 'Zugara',
    description: 'Vue.js, TailwindCss | Zugara accompanies you with removals, household clearances and decluttering with the utmost discretion, a binding fixed price guarantee and full liability. Reliable, clean and with a personal touch.',
    image: zugaraImg,
    tags: ['Vue.js', 'TailwindCss'],
    liveUrl: 'https://mohamedfirasalfarra.github.io/Zugara/',
    category: 'web',
    featured: true,
  },
   {
    title: 'ymediaDesign',
    description: 'React.js, Tailwind CSS, Supabase | Team of passionate creatives dedicated to helping brands thrive in the digital world through innovative design and strategic thinking.',
    image: ymediaImg,
    tags: ['React.js', 'TailwindCss', 'Supabase'],
    liveUrl: 'https://ymedia.design',
    category: 'web',
    featured: true,
  },
  {
    title: 'Devixa Academy',
    description: 'React.js, Tailwind CSS, Supabase | Online learning platform for Devixa Academy.',
    image: devixaacademy,
    tags: ['React.js', 'TailwindCss', 'Supabase'],
    liveUrl: 'https://devixaacademy.vercel.app/',
    category: 'web',
    featured: true,
  },
  {
    title: 'Zenomix',
    description: 'React.js, Tailwind CSS | Zenomix Services UG is your partner for courier and parcel logistics, passenger transport and non-emergency patient journeys.',
    image: Zenomix,
    tags: ['React.js', 'TailwindCss'],
    liveUrl: 'https://zenomix.de/',
    category: 'web',
    featured: true,
  },
  {
    title: 'FamilyCare',
    description: 'Nuxt.js, Bootstrap | E-commerce platform for beauty, hair, and skincare products, designed for smooth shopping experience and responsive UI.',
    image: familyCareImg,
    tags: ['Nuxt.js', 'Bootstrap', 'Node.js'],
    liveUrl: 'https://familycareuae.net',
    category: 'web',
  },
  {
    title: 'HairCut',
    description: 'React.js, TailwindCSS | Responsive barbershop booking website with multiple service sections (VIP, classic, skincare, bridal). Improved booking flow and usability across devices.',
    image: haircutImg,
    tags: ['React', 'JavaScript', 'Supabase', 'TailwindCss'],
    liveUrl: 'https://mohamedfirasalfarra.github.io/EliteCuts/',
    category: 'web',
  },
  {
    title: 'Sports Club',
    description: 'React.js, TailwindCSS | Fitness and bodybuilding website featuring workouts, nutrition plans, Zumba, and slimming/bulking programs.',
    image: sportsClubImg,
    tags: ['React', 'JavaScript', 'Supabase', 'TailwindCss'],
    liveUrl: 'https://mohamedfirasalfarra.github.io/Body-Building/',
    category: 'web',
  },
  {
    title: 'baddarfurniture',
    description: 'Nuxt.js, Bootstrap | Corporate furniture website for a UAE-based company. Built responsive UI with elegant design aligned to brand identity.',
    image: baddarFurnitureImg,
    tags: ['Nuxt.js', 'Bootstrap', 'Node.js'],
    liveUrl: 'https://baddarfurniture.com/',
    category: 'web',
  },
  {
    title: 'Park4Night',
    description: 'Flutter/Dart | Mobile app helping vanlifers, campers, and RV users find parking and camping spots with an intuitive interface.',
    image: park4NightImg,
    tags: ['Flutter', 'Dart', 'Supabase'],
    liveUrl: '#',
    category: 'mobile',
    featured: true,
  },
  {
    title: 'UBook',
    description: 'Flutter/Dart | Social reading app offering book recommendations, clubs, and reading diaries to make reading more interactive and engaging.',
    image: ubookImg,
    tags: ['Flutter', 'Dart'],
    liveUrl: '#',
    category: 'mobile',
    featured: true,
  },
  {
    title: 'IT Support Portfolio',
    description: 'Windows Server, Active Directory, DNS, DHCP | IT infrastructure setup and maintenance project showcasing networking and system administration skills.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
    tags: ['Windows Server','Active Directory','DNS','DHCP'],
    liveUrl: '#',
    category: 'it-support',
    featured: true,
  },
  {
    title: 'Network Lab Setup',
    description: 'Cisco Packet Tracer, VMware | Complete network lab simulation with routing, switching, and virtualization for enterprise environments.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800',
    tags: ['Cisco Packet Tracer','Networking'],
    liveUrl: '#',
    category: 'it-support',
    featured: true,
  },
  {
    title: 'Basic Network Setup',
    description: 'Cisco Packet Tracer | Simple network topology with PCs connected through switches, basic IP addressing and connectivity testing.',
    image: BasicNetworkSetup,
    tags: ['Cisco Packet Tracer','Basic Networking','IP Configuration'],
    liveUrl: '#',
    category: 'it-support',
  },
  {
    title: 'Router Configuration Lab',
    description: 'Cisco Packet Tracer | Basic router setup with static routing.',
    image: RouterConfigurationLab,
    tags: ['Cisco Packet Tracer','Router Configuration','Static Routing'],
    liveUrl: '#',
    category: 'it-support',
  },
];

  const filters = [
    { id: 'all', label: 'All Projects', icon: Filter },
    { id: 'web', label: 'Web Development', icon: Code2 },
    { id: 'mobile', label: 'Mobile Apps', icon: Smartphone },
    { id: 'it-support', label: 'IT Support', icon: Shield },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  const handleBack = () => {
    navigate('/');
  };

  return (
    <section className="relative min-h-screen py-20 bg-zugara-cream dark:bg-zugara-dark transition-colors duration-300 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-zugara-green/20 via-zugara-orange/10 to-zugara-brown/20 dark:from-zugara-green/10 dark:via-zugara-orange/5 dark:to-zugara-brown/10 rounded-full blur-xl md:blur-3xl animate-blob"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-zugara-brown/20 via-zugara-green/10 to-zugara-orange/20 dark:from-zugara-brown/10 dark:via-zugara-green/5 dark:to-zugara-orange/10 rounded-full blur-xl md:blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/3 w-40 h-40 md:w-64 md:h-64 bg-gradient-to-r from-zugara-orange/10 to-zugara-brown/10 dark:from-zugara-orange/5 dark:to-zugara-brown/5 rounded-full blur-lg md:blur-2xl animate-blob animation-delay-4000"></div>
      </div>
      <div className="container mx-auto px-6 relative z-10">
        {/* Header with Back Button */}
        <div ref={headerRef} className={`mb-12 ${headerVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <button
            onClick={handleBack}
            className="group relative inline-flex items-center gap-3 px-6 py-3 bg-white/80 dark:bg-zugara-dark/80 backdrop-blur-sm border-2 border-zugara-brown/30 dark:border-zugara-orange/30 rounded-xl hover:border-zugara-green dark:hover:border-zugara-orange hover:shadow-lg hover:shadow-zugara-green/20 dark:hover:shadow-zugara-orange/20 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-zugara-green/10 to-zugara-orange/10 dark:from-zugara-green/10 dark:to-zugara-orange/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-3">
              <div className="relative">
                <ArrowLeft className="w-5 h-5 text-zugara-brown dark:text-zugara-cream/80 group-hover:text-zugara-green dark:group-hover:text-zugara-orange transition-colors group-hover:-translate-x-1 transition-transform duration-300" />
              </div>
              <Home className="w-5 h-5 text-zugara-brown dark:text-zugara-cream/80 group-hover:text-zugara-green dark:group-hover:text-zugara-orange transition-colors" />
              <span className="font-semibold text-zugara-dark dark:text-zugara-cream group-hover:text-zugara-green dark:group-hover:text-zugara-orange transition-colors">
                Back to Home
              </span>
            </div>
          </button>

          <div className="relative">
            {/* Decorative Elements */}
            <div className="absolute -top-10 -left-10 w-20 h-20 bg-gradient-to-r from-zugara-green/20 to-zugara-orange/20 rounded-full blur-2xl"></div>
            <div className="absolute -top-5 -right-5 w-16 h-16 bg-gradient-to-r from-zugara-orange/20 to-zugara-brown/20 rounded-full blur-xl"></div>

            <div className="relative text-center">
              {/* Icon Badge */}
              <div className="inline-flex items-center justify-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r from-zugara-green/10 to-zugara-orange/10 dark:from-zugara-green/10 dark:to-zugara-orange/10 rounded-full border border-zugara-green/30 dark:border-zugara-orange/30 backdrop-blur-sm">
                <FolderOpen className="w-6 h-6 text-zugara-green dark:text-zugara-orange" />
                <Sparkles className="w-5 h-5 text-zugara-orange dark:text-zugara-orange animate-pulse" />
                <Layers className="w-6 h-6 text-zugara-orange dark:text-zugara-orange" />
              </div>

              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-zugara-dark dark:text-zugara-cream">
                <span className="bg-gradient-to-r from-zugara-brown via-zugara-orange to-zugara-green dark:from-zugara-orange dark:via-zugara-green dark:to-zugara-brown bg-clip-text text-transparent">
                  All Projects
                </span>
              </h2>

              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="h-1 w-16 bg-gradient-to-r from-zugara-green to-zugara-orange rounded-full"></div>
                <div className="w-3 h-3 bg-gradient-to-r from-zugara-orange to-zugara-brown rounded-full animate-pulse"></div>
                <div className="h-1 w-16 bg-gradient-to-r from-zugara-orange to-zugara-brown rounded-full"></div>
              </div>

              <p className="text-lg md:text-xl text-zugara-brown dark:text-zugara-cream/80 max-w-4xl mx-auto leading-relaxed">
                Explore my complete portfolio of <span className="font-semibold text-zugara-green dark:text-zugara-orange">web development</span>, <span className="font-semibold text-zugara-green dark:text-zugara-orange">mobile applications</span>, and <span className="font-semibold text-zugara-green dark:text-zugara-orange">IT infrastructure</span> projects
              </p>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div ref={filtersRef} className={`flex flex-wrap justify-center gap-3 mb-12 ${filtersVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {filters.map((filter, index) => {
            const Icon = filter.icon;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`btn-primary group flex items-center gap-2 ${
                  activeFilter !== filter.id ? 'opacity-60 hover:opacity-100' : ''
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-transform duration-300 ${
                    activeFilter === filter.id ? 'scale-110' : 'group-hover:scale-110'
                  }`}
                />
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Count */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 dark:bg-zugara-dark/50 backdrop-blur-sm rounded-full border border-zugara-brown/30 dark:border-zugara-orange/30">
            <Star className="w-4 h-4 text-zugara-green dark:text-zugara-orange" />
            <span className="text-sm font-medium text-zugara-dark dark:text-zugara-cream">
              Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
            </span>
          </span>
        </div>

        <div ref={projectsRef} className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 ${projectsVisible ? 'animate-fade-in-up' : 'opacity-0'}`} key={activeFilter}>
          {filteredProjects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-white dark:bg-zugara-dark rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                {project.featured && (
                  <div className="absolute top-3 left-3 px-3 py-1 bg-gradient-to-r from-zugara-green to-zugara-orange text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Featured
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white rounded-full hover:bg-zugara-orange hover:text-white transition-colors"
                    aria-label="View live project"
                  >
                    <ExternalLink size={20} />
                  </a>

                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-zugara-dark dark:text-zugara-cream">
                  {project.title}
                </h3>
                <p className="text-zugara-brown dark:text-zugara-cream/80 mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-sm bg-zugara-green/10 dark:bg-zugara-orange/20 text-zugara-green dark:text-zugara-orange rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-zugara-green/10 dark:bg-zugara-orange/10 rounded-full mb-4">
              <Filter className="w-10 h-10 text-zugara-green dark:text-zugara-orange" />
            </div>
            <h3 className="text-2xl font-bold text-zugara-dark dark:text-zugara-cream mb-2">
              No projects found
            </h3>
            <p className="text-zugara-brown dark:text-zugara-cream/80">
              Try selecting a different filter
            </p>
          </div>
        )}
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
