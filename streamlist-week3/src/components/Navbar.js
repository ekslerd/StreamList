import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar({ itemCount }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <span className="material-symbols-outlined brand-icon">movie_filter</span>
          <div className="brand-text">
            <span className="brand-name">EZTechMovie</span>
            <span className="brand-sub">StreamList</span>
          </div>
        </div>

        <nav className="nav-links" aria-label="Main Navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <span className="material-symbols-outlined">playlist_play</span>
            <span>StreamList</span>
            {itemCount > 0 && <span className="nav-badge">{itemCount}</span>}
          </NavLink>

          <NavLink to="/movies" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <span className="material-symbols-outlined">search</span>
            <span>Movies</span>
          </NavLink>

          <NavLink to="/cart" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <span className="material-symbols-outlined">shopping_cart</span>
            <span>Cart</span>
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <span className="material-symbols-outlined">info</span>
            <span>About</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
