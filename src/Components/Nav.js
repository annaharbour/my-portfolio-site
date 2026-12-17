import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Spin as Hamburger } from 'hamburger-react';
import Links from './Links';

const MOBILE_NAV_QUERY = '(max-width: 650px), (max-width: 1024px) and (max-height: 500px) and (orientation: landscape), (min-width: 651px) and (max-width: 800px) and (orientation: portrait)';

function Nav({ selected, handleSelection }) {
  const [isOpen, setOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(() => window.matchMedia(MOBILE_NAV_QUERY).matches);
  

  const pages = ['About', 'Books', 'Events', 'Contact', 'Newsletter'];

  const toggleNav = () => {
    setOpen(!isOpen);
  };

  const handlePageClick = (page) => {
    handleSelection(page);
    setOpen(false); 
  };

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.matchMedia(MOBILE_NAV_QUERY).matches);
      setOpen(false); 
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="nav-container">
      <div
        className="hamburger"
        style={{ display: isSmallScreen ? 'block' : 'none' }}
      >
        <Hamburger
          className="hamburger"
          toggled={isOpen}
          toggle={toggleNav}
          direction="left"
          color="#d6a52b"
        />
      </div>

      <nav className={`nav ${isOpen ? 'open' : ''}`}>
        <ul>
          {pages.map((page) => (
            <li key={page} onClick={() => handlePageClick(page)}>
            <Link
              to={page === 'About' ? '/' : `/${page.toLowerCase()}`}
              className={selected === page ? 'selected' : ''}
            >
              {page.toUpperCase()}
            </Link>
            </li>
          ))}
        </ul>
        <Links />
      </nav>
    </div>
  );
}

export default Nav;
