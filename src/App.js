import React from 'react';
import './App.css';

// Import des composants de layout
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Import des sections
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import TargetAudience from './components/sections/TargetAudience';
import Vision from './components/sections/Vision';
import CTA from './components/sections/CTA';

function App() {
  return (
    <div className="App">
      {/* Header - Navigation */}
      <Header />
      
      {/* Main Content */}
      <main>
        {/* Section Hero - Accueil */}
        <Hero />
        
        {/* Section Features - Solutions */}
        <Features />
        
        {/* Section Target Audience - Publics cibles */}
        <TargetAudience />
        
        {/* Section Vision - Vision à moyen et long terme */}
        <Vision />
        
        {/* Section CTA - Appel à l'action */}
        <CTA />
      </main>
      
      {/* Footer - Pied de page */}
      <Footer />
    </div>
  );
}

export default App;