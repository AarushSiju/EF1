import React from "react";
import { Link } from "react-router-dom";
import { collections } from "./productData";

export function ProductPage({ collection }) {
  return (
    <main className="page-shell product-page" style={{ "--page-accent": collection.accent }}>
      <section className="collection-hero">
        <div className="collection-copy">
          <span className="eyebrow">{collection.kicker}</span>
          <h1>{collection.title}</h1>
          <p>{collection.description}</p>
          <div className="hero-actions">
            <a href="#products" className="primary-action">
              Shop collection
            </a>
            <Link to="/" className="secondary-action">
              Back home
            </Link>
          </div>
        </div>
        <div className="collection-media">
          <img src={collection.heroImage} alt={`${collection.title} collection`} />
        </div>
      </section>

      <section className="section-block" id="products">
        <div className="section-heading">
          <span className="eyebrow">Fresh picks</span>
          <h2>{collection.title} Collection</h2>
        </div>

        <div className="product-grid">
          {collection.products.map((product) => (
            <article className="product-card" key={product.name}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span>{product.tag}</span>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.price}</p>
                <button type="button">Add to bag</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="category-strip">
        {Object.values(collections).map((item) => (
          <Link
            className={item.title === collection.title ? "strip-link active" : "strip-link"}
            to={item.route}
            key={item.title}
          >
            {item.title}
          </Link>
        ))}
      </section>
    </main>
  );
}
