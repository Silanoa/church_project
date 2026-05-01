import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = (_props) => {
  const currentYear = new Date().getFullYear();
  return (
    <div className="footer">
      <div className="footer-links">
        <Link to="/">Accueil</Link>
        <span className="footer-link-slash">/</span>
        <Link to="/about">À propos</Link>
        <span className="footer-link-slash">/</span>
        <Link to="/contact">Contact</Link>
        <span className="footer-link-slash">/</span>
        <Link to="/donation">Donation</Link>
      </div>
      <div className="row">
        <div className="col-sm">
          <p>
            Chapelle Notre Dame d’Afrique (NDA)
            <br />
            <Link to="/">Scolasticat NDA, Liberté 6, Dakar</Link>
            <br />
            <a href="tel:+221778651147">77 865 11 47</a> · <a href="mailto:contact@afinda.org">contact@afinda.org</a>
            <br />
            {currentYear} &copy; Chapelle Notre Dame d’Afrique
          </p>
        </div>
        <div className="col-sm d-none d-sm-none d-md-none d-lg-block footer-logo-col">
          <div className="footer-logo-text">
            <span className="footer-logo-accent">NDA</span>
            <br />
            Chapelle Notre Dame d’Afrique
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
