import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="bg-dark text-white min-vh-100">

      {/* Hero Section */}
      <section className="container py-5">
        <div className="row align-items-center py-5">

          <div className="col-lg-7">

            <span className="badge bg-danger p-2 mb-3">
              YOUR PERSONAL MOVIE LIBRARY
            </span>

            <h1 className="display-3 fw-bold">
              Discover Your Next
              <span className="text-danger"> Favourite Movie</span>
            </h1>

            <p className="lead text-secondary mt-4">
              Explore, manage and organize your favourite movies
              in one place. Build your own movie collection and
              keep track of every movie you love.
            </p>

            <div className="mt-4">
              <Link to="/view" className="btn btn-danger btn-lg me-3 mb-2">
                <i className="bi bi-collection-play me-2"></i>
                Explore Collection
              </Link>

              <Link to="/add" className="btn btn-outline-light btn-lg mb-2">
                <i className="bi bi-plus-circle me-2"></i>
                Add Movie
              </Link>
            </div>

          </div>

          <div className="col-lg-5 text-center mt-5 mt-lg-0">
            <i className="bi bi-film text-danger display-1"></i>
            <h2 className="fw-bold mt-4">Lights. Camera. Action!</h2>
            <p className="text-secondary">
              Every movie has a story. Build yours.
            </p>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="container py-5">

        <div className="text-center mb-5">
          <h2 className="fw-bold">Everything About Your Movies</h2>
          <p className="text-secondary">
            Your movies, your collection, your experience.
          </p>
        </div>

        <div className="row g-4">

          {/* Card 1 */}
          <div className="col-md-4">
            <div className="card bg-secondary bg-opacity-10 text-white border-secondary h-100">
              <div className="card-body text-center p-4">
                <i className="bi bi-plus-circle-fill text-danger display-4"></i>
                <h4 className="fw-bold mt-3">Add Movies</h4>
                <p className="text-secondary">
                  Easily add your favourite movies and save their details.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-4">
            <div className="card bg-secondary bg-opacity-10 text-white border-secondary h-100">
              <div className="card-body text-center p-4">
                <i className="bi bi-collection-fill text-danger display-4"></i>
                <h4 className="fw-bold mt-3">Manage Collection</h4>
                <p className="text-secondary">
                  View, update and delete movies whenever you want.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-md-4">
            <div className="card bg-secondary bg-opacity-10 text-white border-secondary h-100">
              <div className="card-body text-center p-4">
                <i className="bi bi-star-fill text-danger display-4"></i>
                <h4 className="fw-bold mt-3">Rate Movies</h4>
                <p className="text-secondary">
                  Track your favourite movies and maintain your ratings.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="container py-5">
        <div className="bg-danger rounded-4 text-center p-5">
          <h2 className="fw-bold">Ready to Build Your Collection?</h2>
          <p className="lead">
            Start adding your favourite movies today!
          </p>
          <Link to="/add" className="btn btn-light btn-lg fw-bold">
            Get Started
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-center py-4">
        <p className="text-secondary mb-0">
          © 2026 MovieHub. Made for Movie Lovers 🎬
        </p>
      </footer>

    </div>
  )
}

export default Home