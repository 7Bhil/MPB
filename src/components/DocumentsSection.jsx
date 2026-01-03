import React from 'react';
import { FileText, Download, BookOpen, Shield, ChevronRight } from 'lucide-react';

const DocumentsSection = () => {
  const documents = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Charte Fondamentale",
      description: "Les principes et valeurs fondamentales du mouvement",
      downloadUrl: "#",
      pages: "24 pages",
      size: "2.4 MB",
      category: "Fondation"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Livre Blanc 2024",
      description: "Nos propositions concrètes pour le développement du Bénin",
      downloadUrl: "#",
      pages: "48 pages",
      size: "5.1 MB",
      category: "Programme"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Statuts Officiels",
      description: "Document juridique constitutif du mouvement",
      downloadUrl: "#",
      pages: "18 pages",
      size: "1.8 MB",
      category: "Juridique"
    }
  ];

  return (
    <section id="documents" className="py-20 px-4 md:px-6 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-3 h-3 bg-[#003366] rounded-full"></div>
            <div className="w-16 h-px bg-gradient-to-r from-[#003366] to-transparent"></div>
            <div className="text-sm font-semibold text-[#003366] uppercase tracking-wider">
              Documents Officiels
            </div>
            <div className="w-16 h-px bg-gradient-to-l from-[#003366] to-transparent"></div>
            <div className="w-3 h-3 bg-[#003366] rounded-full"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-[#003366] mb-6">
            Textes & Documents
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Accédez aux documents fondateurs et officiels du Mouvement Patriotique du Bénin
          </p>
        </div>

        {/* Grille des documents */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {documents.map((doc, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* En-tête de la carte */}
              <div className="bg-gradient-to-r from-[#003366] to-[#0055AA] p-6">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-lg bg-white/10 flex items-center justify-center">
                    {doc.icon}
                  </div>
                  <span className="text-white text-sm font-semibold bg-white/20 px-3 py-1 rounded-lg">
                    {doc.category}
                  </span>
                </div>
              </div>
              
              {/* Contenu */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#003366] mb-3">
                  {doc.title}
                </h3>
                
                <p className="text-gray-600 mb-6">
                  {doc.description}
                </p>
                
                {/* Métadonnées */}
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-100">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-2 h-2 bg-[#003366] rounded-full"></div>
                      <span>{doc.pages}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-2 h-2 bg-[#0055AA] rounded-full"></div>
                      <span>{doc.size}</span>
                    </div>
                  </div>
                  
                  <div className="text-3xl font-black text-[#003366]/10">
                    PDF
                  </div>
                </div>
                
                {/* Bouton de téléchargement */}
                <a 
                  href={doc.downloadUrl}
                  className="flex items-center justify-center gap-3 bg-gradient-to-r from-[#003366] to-[#0055AA] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-full group"
                >
                  <Download size={18} />
                  <span>Télécharger</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Section archive */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-[#003366] mb-2">
                Archives des Publications
              </h3>
              <p className="text-gray-600">
                Consultez nos rapports et publications antérieures
              </p>
            </div>
            <button className="flex items-center gap-2 text-[#003366] font-semibold hover:text-[#0055AA] transition-colors">
              <span>Voir toutes les archives</span>
              <ChevronRight size={18} />
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { year: "2023", count: "12 documents", color: "bg-blue-100" },
              { year: "2022", count: "8 documents", color: "bg-green-100" },
              { year: "2021", count: "6 documents", color: "bg-yellow-100" },
              { year: "2020", count: "4 documents", color: "bg-purple-100" },
            ].map((archive, idx) => (
              <div 
                key={idx}
                className={`${archive.color} rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer`}
              >
                <div className="text-3xl font-bold text-[#003366] mb-2">
                  {archive.year}
                </div>
                <div className="text-sm text-gray-600">
                  {archive.count}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bannière d'adhésion */}
        <div className="bg-gradient-to-r from-[#003366] to-[#0055AA] rounded-2xl p-8 md:p-12 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-2/3">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Rejoignez le Mouvement Patriotique
              </h3>
              <p className="text-white/90 mb-6">
                Téléchargez notre programme complet et découvrez comment participer 
                à la construction d'un Bénin prospère et souverain.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://docs.google.com/forms/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[#003366] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-3"
                >
                  <span>Adhérer Maintenant</span>
                  <ChevronRight size={18} />
                </a>
                
                <a 
                  href="#"
                  className="bg-transparent border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  Demander plus d'informations
                </a>
              </div>
            </div>
            
            <div className="md:w-1/3">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-4xl font-black mb-4">100%</div>
                <div className="text-lg font-semibold mb-2">Gratuit</div>
                <p className="text-sm text-white/80">
                  Tous nos documents sont accessibles gratuitement
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocumentsSection;