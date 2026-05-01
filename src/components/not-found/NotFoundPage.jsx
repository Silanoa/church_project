import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="text-center" style={{ padding: '60px 20px' }}>
    <Helmet>
      <title>Page introuvable - Chapelle Notre Dame d’Afrique</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <h1>404</h1>
    <p>Désolé, la page que vous cherchez n’existe pas.</p>
    <Link to="/">Retour à l’accueil</Link>
  </div>
);

export default NotFoundPage;
