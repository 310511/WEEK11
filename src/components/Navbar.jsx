import React, { useContext } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import { Moon, Sun, Monitor } from 'lucide-react';

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <Monitor size={24} className="brand-icon" />
          ReactApp
        </Link>
        
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} end>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Contact
          </NavLink>
          <NavLink to="/user/123" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            User Profile
          </NavLink>
        </div>

        <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
