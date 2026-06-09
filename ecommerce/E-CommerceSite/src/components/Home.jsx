import React from "react";
import { Link } from "react-router-dom";
import { collections, featuredCollections } from "./productData";

export function Home() {
  return (
    <main className="page-shell">
      <section className="home-hero">
        <div className="home-hero-copy">
          <span className="eyebrow">Footwear and clothing</span>
          <h1>Step into style. Dress for every day.</h1>
          <p>
            Explore sharp sneakers, easy sandals, breathable tees, crisp shirts,
            and denim that keeps your wardrobe moving.
          </p>
          <div className="hero-actions">
            <Link to="/shoes" className="primary-action">
              Shop footwear
            </Link>
            <Link to="/tshirts" className="secondary-action">
              Shop clothing
            </Link>
          </div>
        </div>
        <div className="home-hero-grid">
          {featuredCollections.map((item) => (
            <Link
              className="hero-tile"
              to={item.route}
              key={item.title}
              style={{ "--tile-accent": item.accent }}
            >
              <img src={item.heroImage} alt={item.title} />
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block" id="about">
        <div className="section-heading">
          <span className="eyebrow">Collections</span>
          <h2>Built for quick browsing</h2>
        </div>
        <div className="collection-grid">
          {Object.values(collections).map((item) => (
            <Link
              className="collection-card"
              to={item.route}
              key={item.title}
              style={{ "--card-accent": item.accent }}
            >
              <img src={item.heroImage} alt={item.title} />
              <div>
                <span>{item.kicker}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="info-band" id="contact">
        <div>
          <span className="eyebrow">Store promise</span>
          <h2>Comfort, fit, and clean everyday style.</h2>
        </div>
        <p>
          Browse by category from the menu, compare fresh picks, and build a
          footwear and clothing cart that works across college, office, travel,
          and weekend plans.
        </p>
      </section>
    </main>
  );
}
