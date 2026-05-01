import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AboutPage from './components/about/AboutPage.jsx';
import ContactPage from './components/contact/ContactPage.jsx';
import DonationPage from './components/donation/DonationPage.jsx';
import HomePage from './components/home/HomePage.jsx';
import NotFoundPage from './components/not-found/NotFoundPage.jsx';
import SBC from './components/sbc/SBC.jsx';

const App = () => (
  <BrowserRouter>
    <SBC>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/donation" element={<DonationPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SBC>
  </BrowserRouter>
);

export default App;
