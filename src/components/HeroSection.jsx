import React, { useEffect, useState } from 'react';
import { ChevronDown, Flag, Users, MapPin, Heart } from 'lucide-react';

const HeroSection = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { value: '10 000+', label: 'Adhérents' },
    { value: '12', label: 'Départements' },
    { value: '4', label: 'Continents' },
    { value: '100%', label: 'Engagés' }
  ];

  return (
    <section 
      id="accueil"
      className="relative min-h-screen flex items-center justify-center pt-20"
      style={{
        background: 'linear-gradient(180deg, #003366 0%, #004488 40%, #ffffff 100%)'
      }}
    >
      {/* Motif géométrique subtil */}
      <div className="absolute inset-0 opacity-[0.05]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10 py-16">
        
        {/* Badge sobre */}
        <div 
          className={`text-center mb-8 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
        >
          <div className="inline-flex items-center gap-3 bg-white/90 backdrop-blur-sm px-6 py-2 rounded-full shadow-sm border border-white/50">
            <Flag className="w-4 h-4 text-blue-900" />
            <span className="text-sm font-semibold text-blue-900 tracking-wide">
              Mouvement Citoyen
            </span>
          </div>
        </div>

        {/* Titre principal sobre et fort */}
        <div 
          className={`text-center mb-12 transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white drop-shadow-lg">
            Mouvement Patriotique<br />
            <span className="text-yellow-400">du Bénin</span>
          </h1>

          <div className="max-w-3xl mx-auto mb-8">
            <p className="text-xl md:text-2xl text-blue-100 font-light leading-relaxed">
              Reprendre la main sur notre destin
            </p>
          </div>

          {/* Citation institutionnelle */}
          <div className="max-w-3xl mx-auto mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-8 shadow-lg border-l-4 border-yellow-400">
              <p className="text-lg text-white leading-relaxed">
                Un mouvement citoyen engagé pour bâtir un Bénin prospère, 
                souverain et fier de son identité
              </p>
            </div>
          </div>
        </div>

        {/* Boutons d'action sobres */}
        <div 
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <a 
            href="https://docs.google.com/forms/"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-yellow-300 hover:shadow-xl transition-all duration-300 flex items-center gap-3"
          >
            <Users className="w-5 h-5" />
            <span>Adhérer au Mouvement</span>
          </a>

          <a 
            href="#vision"
            className="group bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/50 hover:bg-white/20 hover:border-white transition-all duration-300 flex items-center gap-3"
          >
            <span>Notre Vision</span>
            <ChevronDown className="w-5 h-5 transform -rotate-90" />
          </a>
        </div>

        {/* Statistiques sobres */}
        <div 
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-md border border-white/50"
            >
              <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-slate-700 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Valeurs du mouvement */}
        <div 
          className={`max-w-4xl mx-auto transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-md border border-white/50">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Flag className="w-6 h-6 text-green-700" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Patrie</h3>
              <p className="text-sm text-slate-600">Défendre l'intérêt national</p>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-md border border-white/50">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-yellow-700" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Jeunesse</h3>
              <p className="text-sm text-slate-600">Préparer l'avenir</p>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-md border border-white/50">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-red-700" />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">Pouvoir</h3>
              <p className="text-sm text-slate-600">Servir le peuple</p>
            </div>
          </div>
        </div>

        {/* Indicateur de scroll minimaliste */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-white/70">
            <span className="text-xs font-medium uppercase tracking-wider">Découvrir</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        
        .animate-bounce {
          animation: bounce 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;