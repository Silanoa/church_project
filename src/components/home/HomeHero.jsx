import { Link } from 'react-router-dom';
import './HomeHero.css';

const HomeHero = () => {
  return (
    <section className="home-hero" aria-label="Accueil">
      <div className="home-hero-inner">
        <p className="home-hero-kicker">Chapelle Notre Dame d’Afrique</p>
        <h1 className="home-hero-title">Un lieu de prière, de communion et de partage à Dakar</h1>
        <p className="home-hero-subtitle">Scolasticat Notre Dame d’Afrique · Liberté 6</p>
        <div className="home-hero-actions">
          <Link className="btn btn-nda-cta btn-lg" to="/donation">
            Faire un don
          </Link>
          <Link className="btn btn-outline-light btn-lg" to="/about">
            Découvrir
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
