import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Spin as Hamburger } from 'hamburger-react';
import Links from './Links';

function Nav({ selected, handleSelection }) {
  const [isOpen, setOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 650);
  

  const pages = ['About', 'Books', 'Events', 'Contact'];

  const toggleNav = () => {
    setOpen(!isOpen);
  };

  const handlePageClick = (page) => {
    handleSelection(page);
    setOpen(false); 
  };

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 650);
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
