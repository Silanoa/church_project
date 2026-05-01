import Footer from '../footer/Footer';
import Header from '../header/Header';
import '../../../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../../styles/global.css';
import './SBC.css';

const SBC = (props) => {
  return (
    <div>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>
      <Header />
      <main id="main-content">{props.children}</main>
      <Footer />
    </div>
  );
};

export default SBC;
