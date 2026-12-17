import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import About from './About';
import Contact from './Contact';
import Header from './Header';
import Nav from './Nav';
import Books from './Books';
import Events from './Events';
import Newsletter from './Newsletter';
import './App.css';

function App() {
  const [selected, setSelected] = useState('About');

  const handleSelection = (newSelection) => {
    setSelected(newSelection);
  };

  return (
    <Router>
      <div className="App">
        <div className='header-and-nav'>
      <Nav selected={selected} handleSelection={handleSelection} />
        <Header />
        </div>
        <main>
          <Routes>
            <Route path="/" element={<About />} />
            <Route path="/books" element={<Books />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/newsletter" element={<Newsletter />} />
            <Route path="/demos" element={<Navigate to="/books" replace />} />
            <Route path="/qr" element={<Navigate to="/" />} /> 
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
