import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Events from './components/Events';
import Location from './components/Location';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black text-white min-h-screen selection:bg-purple-500 selection:text-white font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Events />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default App;
