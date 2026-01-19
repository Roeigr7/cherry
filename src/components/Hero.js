import React from 'react';
import './Hero.css';
import latest1 from '../assets/latest1.jpg';
import latest2 from '../assets/latest2.jpg';
import { HERO_TEXTS } from '../constants/heroTexts';
import { useCardExpansion } from '../hooks/useCardExpansion';

function Hero() {
  const card1Expansion = useCardExpansion(false, HERO_TEXTS.truncation.maxLength);
  const card2Expansion = useCardExpansion(false, HERO_TEXTS.truncation.maxLength);
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">{HERO_TEXTS.mainTitle}</h1>
        <p className="hero-subtitle">{HERO_TEXTS.mainSubtitle}</p>
        <button className="hero-button">{HERO_TEXTS.buttons.shopNow}</button>
      </div>
      <div className="hero-cards">
        <div className="hero-card">
          <img src={latest1} alt="Latest 1" className="hero-card-image" />
          <div className="hero-card-content">
            <h3 className="hero-card-title">{HERO_TEXTS.card1.title}</h3>
            <p className="hero-card-subtitle">
              {card1Expansion.isExpanded ? HERO_TEXTS.card1.subtitle : card1Expansion.truncateText(HERO_TEXTS.card1.subtitle)}
            </p>
            <button className="hero-card-button" onClick={card1Expansion.toggle}>
              {card1Expansion.isExpanded ? HERO_TEXTS.buttons.readLess : HERO_TEXTS.buttons.readMore}
            </button>
          </div>
        </div>
        <div className="hero-card">
          <img src={latest2} alt="Latest 2" className="hero-card-image" />
          <div className="hero-card-content">
            <h3 className="hero-card-title">{HERO_TEXTS.card2.title}</h3>
            <p className="hero-card-subtitle">
              {card2Expansion.isExpanded ? HERO_TEXTS.card2.subtitle : card2Expansion.truncateText(HERO_TEXTS.card2.subtitle)}
            </p>
            <button className="hero-card-button" onClick={card2Expansion.toggle}>
              {card2Expansion.isExpanded ? HERO_TEXTS.buttons.readLess : HERO_TEXTS.buttons.readMore}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
