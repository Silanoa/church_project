import { Helmet } from 'react-helmet';
import HomeHero from './HomeHero';
import HomePageGenerosity from './HomePageGenerosity';
import HomePageIntro from './HomePageIntro';
import HomePageMeetingTimes from './HomePageMeetingTimes';
import HomePageText from './HomePageText';
import './HomePage.css';

const HomePage = (_props) => {
  return (
    <div className="home-page">
      <Helmet>
        <title>Chapelle Notre Dame d’Afrique</title>
        <meta
          name="description"
          content="Chapelle Notre Dame d’Afrique (NDA) – un lieu de prière, de communion et de partage à Dakar."
        />
        <link rel="canonical" href="https://www.afinda.org/" />
      </Helmet>
      <HomeHero />
      <HomePageIntro />
      <HomePageText />
      <HomePageMeetingTimes />
      <HomePageGenerosity />
    </div>
  );
};

export default HomePage;
