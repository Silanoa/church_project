import './HomePageText.css';

const HomePageText = (_props) => {
  return (
    <div className="row home-page-story-row">
      <div className="col-md homepage-text about d-flex flex-column">
        <h3>Un espace devenu exigu</h3>
        <hr />
        <p>
          À l'origine, la chapelle disposait d'une capacité assise d'environ 50 personnes, un espace de prière qui a
          longtemps suffi à notre communauté.
        </p>
        <img
          className="homepage-text-image"
          src="/images/photo_1_2026-05-01_14-05-33.jpg"
          alt="Cour actuelle avec bancs"
          loading="lazy"
        />
      </div>
      <div className="col-md homepage-text vision d-flex flex-column">
        <h3>Les défis</h3>
        <hr />
        <p>
          Dès 2004, face à l'augmentation constante du nombre de fidèles, le Scolasticat a été contraint d'organiser les
          messes en extérieur, dans la cour. Cette situation nous confronte à de multiples défis : célébrations sous la
          pluie ou en plein soleil, manque de places assises et difficultés à maintenir une convivialité.
        </p>
        <img
          className="homepage-text-image"
          src="/images/photo_3_2026-05-01_14-05-33.jpg"
          alt="Messes extérieures avec foule"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default HomePageText;
