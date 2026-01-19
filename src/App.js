import React from 'react';
import './App.css';
import CountdownTimer from './components/CountdownTimer';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import { useScrollVisibility } from './hooks/useScrollVisibility';

function App() {
  const showBackToTop = useScrollVisibility(30);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="App">
      <Navbar />
      <CountdownTimer />
      <Hero />
      <Products />
      {showBackToTop && (
        <button className="back-to-top" onClick={scrollToTop}>
          ↑
        </button>
      )}
    </div>
  );
}

export default App;
