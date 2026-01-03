// TestimonialsSection.jsx
import React from 'react';
import { Star, Quote, User } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Marie Akossiwa",
      role: "Étudiante à Cotonou",
      content: "Rejoindre le MPB a changé ma vision du patriotisme. Aujourd'hui, je me sens utile à mon pays et je comprends mieux les enjeux nationaux.",
      rating: 5,
      location: "Cotonou"
    },
    {
      name: "Jean Sègbé",
      role: "Entrepreneur",
      content: "Les formations en leadership m'ont donné les outils pour mieux gérer mon entreprise tout en contribuant au développement de ma communauté.",
      rating: 5,
      location: "Parakou"
    },
    {
      name: "Fatou Diop",
      role: "Diaspora en France",
      content: "Enfin un mouvement qui rassemble la diaspora autour d'une vision constructive pour le Bénin. Je suis fière de participer à distance.",
      rating: 4,
      location: "Paris"
    },
    {
      name: "Koffi Adékpètè",
      role: "Professeur",
      content: "Le MPB redonne espoir à la jeunesse. Nos élèves trouvent enfin des modèles positifs et une voie pour servir leur pays.",
      rating: 5,
      location: "Abomey-Calavi"
    },
    {
      name: "Laure Atindéhou",
      role: "Femme d'affaires",
      content: "L'approche inclusive du MPB m'a permis de m'engager malgré mon emploi du temps chargé. Chacun peut contribuer à sa manière.",
      rating: 5,
      location: "Porto-Novo"
    },
    {
      name: "Amadou Bello",
      role: "Jeune agriculteur",
      content: "Grâce au MPB, j'ai pu créer une coopérative agricole. Notre production a augmenté de 40% en un an.",
      rating: 4,
      location: "Natitingou"
    }
  ];

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            className={`w-4 h-4 ${
              index < rating ? 'text-[#FFD700] fill-[#FFD700]' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-20 px-4 md:px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-6">
            <div className="w-20 h-px bg-gradient-to-r from-transparent to-[#FFD700]"></div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-[#FFD700]" />
              <div className="text-sm font-semibold text-[#003366] uppercase tracking-wider">
                Témoignages
              </div>
              <Star className="w-5 h-5 text-[#FFD700]" />
            </div>
            <div className="w-20 h-px bg-gradient-to-l from-transparent to-[#FFD700]"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-[#003366] mb-6">
            Ils témoignent
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Découvrez les expériences de nos membres à travers le Bénin et la diaspora
          </p>
        </div>

        {/* Grille des témoignages */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100"
            >
              {/* Citation */}
              <div className="mb-6">
                <Quote className="w-8 h-8 text-[#003366]/20 mb-4" />
                <p className="text-gray-600 italic leading-relaxed">
                  "{testimonial.content}"
                </p>
              </div>
              
              {/* Note en étoiles */}
              <div className="mb-4">
                {renderStars(testimonial.rating)}
              </div>
              
              {/* Informations de la personne */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-[#003366] to-[#0055AA] rounded-full flex items-center justify-center text-white">
                  <User className="w-6 h-6" />
                </div>
                
                <div>
                  <div className="font-bold text-[#003366]">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-gray-500 mt-1">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-[#FFD700] rounded-full"></span>
                      {testimonial.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Statistiques */}
        <div className="mt-16 bg-gradient-to-r from-[#003366] to-[#0055AA] rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-sm text-white/80">Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">4.8</div>
              <div className="flex justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" />
                ))}
              </div>
              <div className="text-sm text-white/80">Note moyenne</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-sm text-white/80">Témoignages</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">12</div>
              <div className="text-sm text-white/80">Départements</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;