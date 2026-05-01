import { Link } from 'react-router-dom';
import './HomePageGenerosity.css';

const HomePageGenerosity = () => {
  return (
    <div className="home-page-generosity">
      <div className="row">
        <div className="offset-md-2 col-md-8">
          <h2>Appel à la générosité</h2>
          <p>
            La chapelle est devenue trop exiguë pour accueillir dignement la communauté. Depuis plusieurs années, une
            partie des célébrations se tient dans la cour, avec les contraintes du soleil, de la pluie et du manque de
            places assises. C’est pourquoi nous lançons un appel à la solidarité pour soutenir le projet
            d’agrandissement de la Chapelle Notre Dame d’Afrique.
          </p>
          <blockquote>
            « Que Dieu vous en donne les moyens et vous rende au centuple ce que vous donnerez pour la Chapelle NDA. »
          </blockquote>
          <p className="home-page-generosity-verse">
            <span className="home-page-generosity-verse-text">
              « Que chacun donne comme il l’a résolu en son cœur, sans tristesse ni contrainte; car Dieu aime celui qui
              donne avec joie. »
            </span>
            <span className="home-page-generosity-verse-ref">— 2 Corinthiens 9:7</span>
          </p>
          <div className="text-center mt-4">
            <Link className="btn btn-nda-cta btn-lg" to="/donation">
              Nous soutenir
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePageGenerosity;
