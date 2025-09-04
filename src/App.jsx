import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import OnlineConsultation from './components/OnlineConsultation';
import ClinicConsultation from './components/ClinicConsultation';
import Articles from './components/Articles';
import Testimonials from './components/Testimonials';
import AppDownload from './components/AppDownload';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <Services />
      <OnlineConsultation />
      <ClinicConsultation />
      <Articles />
      <Testimonials />
      <AppDownload />
      <Footer />
    </div>
  );
}

export default App;