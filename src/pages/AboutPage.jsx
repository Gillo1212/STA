import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

const AboutPage = () => {
  return (
    <>
      {/* About Header */}
      <section className="bg-primary text-white py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-4">À propos de SeneTech Adventures</h1>
            <p className="text-lg mb-0">
              La première plateforme numérique de tourisme collaboratif au Sénégal
            </p>
          </div>
        </div>
      </section>
      
      {/* About Content */}
      <section className="py-16 bg-light">
        <div className="container">
          <div className="bg-white rounded-lg shadow-md p-8 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6" data-aos="fade-right">
                <h2 className="text-3xl font-bold mb-4">Notre histoire</h2>
                <p>
                  SeneTech Adventures est né d'une vision commune : celle de créer une plateforme qui connecterait directement les voyageurs aux communautés locales sénégalaises, en utilisant la technologie comme pont entre tradition et innovation.
                </p>
                <p>
                  Fondée en janvier 2025 par Camel, Justine et Gilbert, notre startup ambitionne de révolutionner l'industrie du tourisme au Sénégal en proposant une approche plus inclusive, durable et authentique.
                </p>
                <p>
                  Notre équipe combine expertise en technologie, connaissance approfondie du territoire sénégalais et passion pour le développement communautaire, afin d'offrir une expérience touristique véritablement transformative.
                </p>
              </div>
              
              <div className="relative" data-aos="fade-left">
                <img 
                  src="https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80" 
                  alt="SeneTech Adventures Team" 
                  className="rounded-lg w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          
          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-md p-8" data-aos="fade-up">
              <h3 className="text-2xl font-bold mb-4 text-primary">Notre Vision</h3>
              <p>Devenir la référence du tourisme digital communautaire en Afrique de l'Ouest d'ici 5 ans, en créant un modèle innovant qui allie technologie et authenticité culturelle.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-8" data-aos="fade-up" data-aos-delay="100">
              <h3 className="text-2xl font-bold mb-4 text-primary">Notre Mission</h3>
              <p>Démocratiser l'accès au marché touristique pour les communautés locales tout en enrichissant l'expérience des voyageurs grâce aux technologies numériques, pour un tourisme plus équitable et durable.</p>
            </div>
          </div>
          
          {/* Values */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-12" data-aos="fade-up">
            <h2 className="text-3xl font-bold mb-6 text-center">Nos Valeurs</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center p-6 rounded-lg bg-light">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaCheckCircle className="text-2xl text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Authenticité</h3>
                <p>Nous valorisons les expériences véritables qui reflètent la richesse culturelle du Sénégal, loin des sentiers battus du tourisme de masse.</p>
              </div>
              
              <div className="text-center p-6 rounded-lg bg-light">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaCheckCircle className="text-2xl text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Innovation</h3>
                <p>Nous exploitons le potentiel des technologies numériques pour créer des expériences immersives et accessibles à tous.</p>
              </div>
              
              <div className="text-center p-6 rounded-lg bg-light">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaCheckCircle className="text-2xl text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Impact Social</h3>
                <p>Nous nous engageons à générer des retombées économiques directes pour les communautés locales et à préserver leur patrimoine culturel.</p>
              </div>
            </div>
          </div>
          
          {/* Team */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-12" data-aos="fade-up">
            <h2 className="text-3xl font-bold mb-6 text-center">Notre Équipe</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="mb-4 overflow-hidden rounded-full w-40 h-40 mx-auto">
                  <img 
                    src="https://randomuser.me/api/portraits/men/32.jpg" 
                    alt="Camel Nadège Manga" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold">Camel Nadège Manga</h3>
                <p className="text-primary mb-2">Directeur Opérationnel</p>
                <p className="text-sm">Expert en tourisme durable avec un réseau local étendu et une expérience internationale en gestion de la clientèle.</p>
              </div>
              
              <div className="text-center">
                <div className="mb-4 overflow-hidden rounded-full w-40 h-40 mx-auto">
                  <img 
                    src="https://randomuser.me/api/portraits/women/65.jpg" 
                    alt="Justine Nzally" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold">Justine Nzally</h3>
                <p className="text-primary mb-2">Directrice Marketing</p>
                <p className="text-sm">Spécialiste en marketing et en relation client avec une expérience significative dans le secteur de l'hôtellerie.</p>
              </div>
              
              <div className="text-center">
                <div className="mb-4 overflow-hidden rounded-full w-40 h-40 mx-auto">
                  <img 
                    src="https://randomuser.me/api/portraits/men/75.jpg" 
                    alt="Gilbert Nadieline" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold">Gilbert Nadieline</h3>
                <p className="text-primary mb-2">Directeur Technique</p>
                <p className="text-sm">Développeur spécialisé en applications web, en automatisation et en systèmes d'information.</p>
              </div>
            </div>
          </div>
          
          {/* CTA */}
          <div className="text-center" data-aos="fade-up">
            <h2 className="text-3xl font-bold mb-4">Rejoignez l'aventure</h2>
            <p className="max-w-2xl mx-auto mb-6">
              Que vous soyez voyageur en quête d'authenticité ou guide local souhaitant partager votre patrimoine, SeneTech Adventures vous ouvre ses portes.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/blog" className="btn btn-primary">
                Découvrir notre blog
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;