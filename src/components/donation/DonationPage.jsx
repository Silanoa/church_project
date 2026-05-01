import Page from '../page/Page';
import PageBanner from '../page/PageBanner';
import './DonationPage.css';

const DonationPage = () => {
  return (
    <Page>
      <PageBanner
        imageUrl="/images/photo_2_2026-05-01_14-05-33.jpg"
        titleColour="white"
        title="NOUS SOUTENIR"
        description="Contribuez au projet d’agrandissement de la Chapelle Notre Dame d’Afrique (NDA) à Dakar."
      />

      <div className="ml-3 mr-3 pt-4 pb-4">
        <h2>Projet d’agrandissement</h2>
        <p className="text-muted">
          La Chapelle Notre Dame d’Afrique (NDA), au cœur du Scolasticat Notre Dame d’Afrique à Liberté 6, grandit avec
          sa communauté.
        </p>
        <p>
          Face à ce constat, l'ensemble de la communauté sollicite votre bienveillance. Votre soutien financier ou
          matériel est crucial pour nous aider à réaliser les travaux d’agrandissement de la Chapelle Notre Dame
          d’Afrique (NDA).
        </p>
        <blockquote className="donation-blessing">
          <p className="mb-2">
            Nous confions ce projet à votre générosité et à votre prière. Que le Seigneur vous en donne les moyens et
            vous rende au centuple ce que vous offrirez pour l’agrandissement de la Chapelle Notre Dame d’Afrique.
          </p>
          <p className="mb-0">
            <strong>— Bénédiction pour les bienfaiteurs</strong>
          </p>
        </blockquote>

        <hr />

        <h2>Méthodes de contribution</h2>
        <p className="text-muted">Dons par services mobiles (numéro unique) :</p>
        <div className="row mt-4">
          <div className="col-md mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <img
                  src="/images/photo_6_2026-05-01_14-05-33.jpg"
                  alt="Wave"
                  style={{ maxHeight: 60, width: 'auto' }}
                  loading="lazy"
                />
                <h3 className="mt-3">Wave</h3>
                <p className="mb-2">
                  <strong>77 865 11 47</strong>
                </p>
                <a className="btn btn-nda-cta" href="tel:+221778651147">
                  Contacter
                </a>
              </div>
            </div>
          </div>

          <div className="col-md mb-3">
            <div className="card h-100">
              <div className="card-body text-center">
                <img
                  src="/images/photo_7_2026-05-01_14-05-33.jpg"
                  alt="Orange Money"
                  style={{ maxHeight: 60, width: 'auto' }}
                  loading="lazy"
                />
                <h3 className="mt-3">Orange Money</h3>
                <p className="mb-2">
                  <strong>77 865 11 47</strong>
                </p>
                <a className="btn btn-nda-cta" href="tel:+221778651147">
                  Contacter
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </Page>
  );
};

export default DonationPage;
