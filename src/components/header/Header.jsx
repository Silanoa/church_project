import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [collapsed, setCollapsed] = useState(true);

  const navBarToggleClick = () => {
    setCollapsed((c) => !c);
  };

  const navLinkClick = () => {
    setCollapsed(true);
  };

  const navLinkLogoClick = () => {
    setCollapsed(true);
  };

  const collapsedClass = collapsed ? 'collapse' : '';
  const navClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

  return (
    <nav className="sbc-navbar navbar fixed-top navbar-expand-xl navbar-light">
      <Link to="/" className="navbar-brand" onClick={navLinkLogoClick}>
        <span className="sbc-navbar-brand-text">
          <span className="sbc-navbar-brand-accent">NDA</span>
          <span className="d-none d-sm-inline"> – Chapelle Notre Dame d’Afrique</span>
        </span>
      </Link>
      <button className="navbar-toggler" type="button" onClick={navBarToggleClick}>
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className={`${collapsedClass} navbar-collapse sbc-navbar-collapse`} id="navbarSupportedContent">
        <ul className="navbar-nav sbc-navbar-content ms-auto">
          <li className="nav-item">
            <NavLink to="/about" className={navClass} onClick={navLinkClick}>
              À propos
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contact" className={navClass} onClick={navLinkClick}>
              Contact
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/donation" className={navClass} onClick={navLinkClick}>
              Donation
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/donation" className={() => 'nav-link btn btn-sm btn-nda-cta'} onClick={navLinkClick}>
              Faire un don
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;
