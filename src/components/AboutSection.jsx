import React from 'react';
import { Target, Globe, Award, TrendingUp, ChevronRight } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Vision 2035",
      description: "Un Bénin développé, prospère et souverain"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Impact National",
      description: "Présents dans les 77 communes du Bénin"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Excellence",
      description: "Formation des leaders de demain"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Croissance",
      description: "+5000 adhérents chaque année"
    }
  ];

  return (
    <section id="apropos" className="py-16 px-4 md:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Colonne gauche - Image */}
          <div className="relative">
            <div className="relative h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="data:image/jpeg;base64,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"
                alt="Mouvement Patriotique du Bénin"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
            </div>
            
            {/* Badge décoratif */}
            <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-blue-900 px-8 py-4 rounded-2xl shadow-xl">
              <div className="text-3xl font-bold">MPB</div>
              <div className="text-sm font-semibold">Depuis 2023</div>
            </div>
          </div>
          
          {/* Colonne droite - Contenu */}
          <div>
            <div className="mb-8">
              <span className="inline-block bg-blue-100 text-blue-900 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                À Propos de Nous
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
                Un Mouvement pour l'Excellence et la Prospérité
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Le Mouvement Patriotique du Bénin (MPB) est une initiative citoyenne engagée 
                pour le développement durable de notre nation. Nous rassemblons des Béninoises 
                et Béninois déterminés à bâtir un avenir meilleur pour les générations futures.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Notre approche combine tradition et innovation, en mettant l'accent sur 
                l'éducation, l'entrepreneuriat et le leadership citoyen.
              </p>
            </div>
            
            {/* Caractéristiques */}
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-900">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Bouton d'action */}
            <div className="mt-10">
              <a 
                href="#contact"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-900 to-blue-800 text-white px-8 py-4 rounded-full font-bold hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <span>Rejoindre le Mouvement</span>
                <ChevronRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;