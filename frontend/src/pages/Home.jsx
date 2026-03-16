import React from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Games } from '../components/Games';
import { Services } from '../components/Services';
import { Clients } from '../components/Clients';
import { Vision } from '../components/Vision';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      <Hero />
      <About />
      <Games />
      <Services />
      <Clients />
      <Vision />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;
