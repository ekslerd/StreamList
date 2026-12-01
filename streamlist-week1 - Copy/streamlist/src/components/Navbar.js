import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="material-symbols-outlined brand-icon">live_tv</span>
        <span className="brand-name">EZTech StreamList</span>
      </div>

      <nav className="navbar-links" aria-label="Main navigation">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          <span className="material-symbols-outlined">playlist_add</span>
          <span>StreamList</span>
        </NavLink>

        <NavLink
          to="/movies"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          <span className="material-symbols-outlined">movie</span>
          <span>Movies</span>
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          <span className="material-symbols-outlined">shopping_cart</span>
          <span>Cart</span>
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          <span className="material-symbols-outlined">info</span>
          <span>About</span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
