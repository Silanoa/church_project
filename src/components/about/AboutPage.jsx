import { useEffect, useState } from 'react';
import Page from '../page/Page';
import PageBanner from '../page/PageBanner';
import './AboutPage.css';

const AboutPage = () => {
  const [lightboxSrc, setLightboxSrc] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxSrc(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeLightbox = () => setLightboxSrc(null);

  return (
    <Page>
      <div className="about-page">
        <PageBanner
          imageUrl="/images/photo_4_2026-05-01_14-05-33.jpg"
          bannerMobilePosition="center"
          titleColour="white"
          title="À PROPOS"
          description="Découvrez l’histoire et la mission de la Chapelle Notre Dame d’Afrique (NDA) à Liberté 6, Dakar."
        />

        <div className="about-page-content">
          <h2>Notre histoire</h2>
          <p>
            La Chapelle Notre Dame d’Afrique est une composante essentielle du Scolasticat Notre Dame d’Afrique,
            idéalement situé à Liberté 6 extension.
          </p>
          <p>
            À l'origine, la chapelle disposait d’une capacité assise d’environ 50 personnes, un espace de prière qui a
            longtemps suffi à notre communauté naissante.
          </p>
          <p>
            Dès 2004, face à l'augmentation constante du nombre de fidèles, le Scolasticat a été contraint d'organiser
            les messes en extérieur, dans la cour. Cette situation nous confronte à de multiples défis : célébrations
            sous la pluie ou en plein soleil, manque de places assises et difficultés à maintenir une convivialité
            optimale.
          </p>
          <p>
            Aujourd'hui, nos messes dominicales rassemblent plus de <strong>500 fidèles</strong>.
          </p>

          <hr />

          <h2>Notre mission</h2>
          <div className="row mt-3">
            <div className="col-md mb-3">
              <div className="card h-100 about-mission-card">
                <div className="card-body">
                  <h3 className="card-title">
                    <i className="fas fa-praying-hands about-mission-icon" aria-hidden="true"></i> Prière
                  </h3>
                  <p className="card-text">
                    Un lieu de recueillement et de célébration au service de la communauté du Scolasticat et du
                    voisinage.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md mb-3">
              <div className="card h-100 about-mission-card">
                <div className="card-body">
                  <h3 className="card-title">
                    <i className="fas fa-people-group about-mission-icon" aria-hidden="true"></i> Communauté
                  </h3>
                  <p className="card-text">
                    Un espace de communion, d’accueil et de partage, favorisant une convivialité fraternelle.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md mb-3">
              <div className="card h-100 about-mission-card">
                <div className="card-body">
                  <h3 className="card-title">
                    <i className="fas fa-person-shelter about-mission-icon" aria-hidden="true"></i> Agrandissement
                  </h3>
                  <p className="card-text">
                    Répondre durablement à la croissance des fidèles en améliorant l’accueil, le confort et la sécurité
                    des célébrations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <hr />

          <h2>Galerie photos</h2>
          <div className="row g-3 mt-1">
            {[
              '/images/photo_1_2026-05-01_14-05-33.jpg',
              '/images/photo_2_2026-05-01_14-05-33.jpg',
              '/images/photo_3_2026-05-01_14-05-33.jpg',
              '/images/photo_4_2026-05-01_14-05-33.jpg',
            ].map((src) => (
              <div key={src} className="col-12 col-sm-6 col-lg-3">
                <button type="button" className="about-gallery-btn" onClick={() => setLightboxSrc(src)}>
                  <img className="about-gallery-img" src={src} alt="Chapelle Notre Dame d’Afrique" loading="lazy" />
                </button>
              </div>
            ))}
          </div>

          <hr />

          <h2>Équipe</h2>
          <img
            className="about-team-img"
            src="/images/photo_5_2026-05-01_14-05-33.jpg"
            alt="Équipe avec l’évêque"
            loading="lazy"
          />
        </div>
      </div>

      {lightboxSrc && (
        <div className="about-lightbox" role="dialog" aria-modal="true" aria-label="Aperçu de la photo">
          <button
            type="button"
            className="about-lightbox-backdrop"
            onClick={closeLightbox}
            aria-label="Fermer"
          ></button>
          <div className="about-lightbox-content">
            <img className="about-lightbox-img" src={lightboxSrc} alt="Agrandissement" />
          </div>
        </div>
      )}
    </Page>
  );
};

export default AboutPage;
