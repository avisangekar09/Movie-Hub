import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-lg">
      <div className="container">

        {/* Brand */}
        <Link className="navbar-brand fw-bold fs-3" to="/">
          <span className="text-danger">🎬</span> Movie<span className="text-danger">Hub</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#movieNavbar"
          aria-controls="movieNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="movieNavbar">
          <ul className="navbar-nav ms-auto gap-lg-3">

            <li className="nav-item">
              <NavLink
                to="/add"
                end
                className={({ isActive }) =>
                  `nav-link fw-semibold ${isActive ? 'active text-danger' : ''}`
                }
              >
                <i className="bi bi-plus-circle me-2"></i>
                Add Movie
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/view"
                className={({ isActive }) =>
                  `nav-link fw-semibold ${isActive ? 'active text-danger' : ''}`
                }
              >
                <i className="bi bi-collection-play me-2"></i>
                Collection
              </NavLink>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Navbar