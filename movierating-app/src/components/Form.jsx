import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { addMovie, getById, updateMovie } from './apiConfig';

function Form() {

    const [movie, setMovie] = useState({
        title: "",
        year: "",
        lead: "",
        collection: "",
        verdict: "",
        rating: ""
    })

    const navigate = useNavigate();
    const { id } = useParams();

    const [errors, setErrors] = useState({})

    // Popup State
    const [popup, setPopup] = useState({
        show: false,
        message: '',
        type: 'success'
    })

    // Show Popup
    const showPopup = (message, type = 'success') => {
        setPopup({
            show: true,
            message,
            type
        })
    }

    // Handle Input Change
    const handleChange = (e) => {
        setMovie({
            ...movie,
            [e.target.name]: e.target.value
        })
    }

    // Form Validation
    const validate = () => {

        const temperrors = {}

        if (!movie.title.trim())
            temperrors.title = "Title is Required";

        if (!movie.year)
            temperrors.year = "Year is required";

        if (!movie.lead.trim())
            temperrors.lead = "Lead is required";

        if (!movie.collection)
            temperrors.collection = "Collection is required";

        if (!movie.verdict.trim())
            temperrors.verdict = "Verdict is required";

        if (!movie.rating)
            temperrors.rating = "Rating is required";

        setErrors(temperrors);

        return Object.keys(temperrors).length === 0;
    }

    // Handle Submit
    const handleSubmit = (e) => {

        e.preventDefault();

        if (validate()) {

            if (id) {

                updateMovie(id, movie)
                    .then(() => {
                        showPopup("Movie Updated Successfully!", "success");

                        // setTimeout(() => {
                        //     navigate('/view')
                        // }, 1500);

                    })
                    .catch(() => {
                        showPopup("Failed to Update Movie!", "danger")
                    })

            } else {

                addMovie(movie)
                    .then(() => {
                        showPopup("Movie Added Successfully!", "success");

                        // setTimeout(() => {
                        //     navigate('/view')
                        // }, 1500);

                    })
                    .catch(() => {
                        showPopup("Failed to Add Movie!", "danger")
                    })
            }
        }
    }

    // Fetch Movie for Editing
    useEffect(() => {

        if (id) {
            getById(id)
                .then((res) => setMovie(res.data))
                .catch(() => showPopup("Failed to Fetch Movie!", "danger"));
        }

    }, [id])

    return (

        <div className="container-fluid bg-dark text-white min-vh-100 py-5">

            <div className="container">

                {/* Heading */}
                <div className="text-center mb-5">

                    <i className="bi bi-film text-danger display-3"></i>

                    <h1 className="fw-bold mt-3">
                        {id ? "Update Movie" : "Add New Movie"}
                    </h1>

                    <p className="text-secondary">
                        {id
                            ? "Update your movie details below"
                            : "Add your favourite movie to your collection"}
                    </p>

                </div>

                {/* Form Card */}
                <div className="row justify-content-center">

                    <div className="col-12 col-md-10 col-lg-8 col-xl-7">

                        <div className="card bg-secondary bg-opacity-10 border-secondary shadow-lg">

                            <div className="card-body p-4 p-md-5">

                                <form onSubmit={handleSubmit}>

                                    <div className="row g-4">

                                        {/* Movie Title */}
                                        <div className="col-12">

                                            <label htmlFor="title" className="form-label fw-semibold">
                                                <i className="bi bi-camera-reels me-2 text-danger"></i>
                                                Movie Title
                                            </label>

                                            <input
                                                type="text"
                                                className={`form-control bg-dark text-white border-secondary ${errors.title ? 'is-invalid' : ''}`}
                                                id="title"
                                                name="title"
                                                value={movie.title}
                                                onChange={handleChange}
                                                placeholder="Enter movie title"
                                            />

                                            <div className="invalid-feedback">
                                                {errors.title}
                                            </div>

                                        </div>

                                        {/* Release Year */}
                                        <div className="col-12 col-md-6">

                                            <label htmlFor="year" className="form-label fw-semibold">
                                                <i className="bi bi-calendar-event me-2 text-danger"></i>
                                                Release Year
                                            </label>

                                            <input
                                                type="number"
                                                className={`form-control bg-dark text-white border-secondary ${errors.year ? 'is-invalid' : ''}`}
                                                id="year"
                                                name="year"
                                                value={movie.year}
                                                onChange={handleChange}
                                                placeholder="e.g. 2024"
                                            />

                                            <div className="invalid-feedback">
                                                {errors.year}
                                            </div>

                                        </div>

                                        {/* Lead Actor */}
                                        <div className="col-12 col-md-6">

                                            <label htmlFor="lead" className="form-label fw-semibold">
                                                <i className="bi bi-person-fill me-2 text-danger"></i>
                                                Lead Actor / Actress
                                            </label>

                                            <input
                                                type="text"
                                                className={`form-control bg-dark text-white border-secondary ${errors.lead ? 'is-invalid' : ''}`}
                                                id="lead"
                                                name="lead"
                                                value={movie.lead}
                                                onChange={handleChange}
                                                placeholder="Enter lead actor"
                                            />

                                            <div className="invalid-feedback">
                                                {errors.lead}
                                            </div>

                                        </div>

                                        {/* Collection */}
                                        <div className="col-12 col-md-6">

                                            <label htmlFor="collection" className="form-label fw-semibold">
                                                <i className="bi bi-currency-rupee me-2 text-danger"></i>
                                                Box Office Collection
                                            </label>

                                            <input
                                                type="number"
                                                className={`form-control bg-dark text-white border-secondary ${errors.collection ? 'is-invalid' : ''}`}
                                                id="collection"
                                                name="collection"
                                                value={movie.collection}
                                                onChange={handleChange}
                                                placeholder="Enter collection"
                                            />

                                            <div className="invalid-feedback">
                                                {errors.collection}
                                            </div>

                                        </div>

                                        {/* Rating */}
                                        <div className="col-12 col-md-6">

                                            <label htmlFor="rating" className="form-label fw-semibold">
                                                <i className="bi bi-star-fill me-2 text-warning"></i>
                                                Movie Rating (Out of 10)
                                            </label>

                                            <input
                                                type="number"
                                                min="0"
                                                max="10"
                                                step="0.1"
                                                className={`form-control bg-dark text-white border-secondary ${errors.rating ? 'is-invalid' : ''}`}
                                                id="rating"
                                                name="rating"
                                                value={movie.rating}
                                                onChange={handleChange}
                                                placeholder="e.g. 8.5"
                                            />

                                            <div className="invalid-feedback">
                                                {errors.rating}
                                            </div>

                                        </div>

                                        {/* Verdict */}
                                        <div className="col-12">

                                            <label htmlFor="verdict" className="form-label fw-semibold">
                                                <i className="bi bi-award me-2 text-danger"></i>
                                                Movie Verdict
                                            </label>

                                            <select
                                                className={`form-select bg-dark text-white border-secondary ${errors.verdict ? 'is-invalid' : ''}`}
                                                id="verdict"
                                                name="verdict"
                                                value={movie.verdict}
                                                onChange={handleChange}
                                            >

                                                <option value="">Select Movie Verdict</option>
                                                <option value="Blockbuster">Blockbuster</option>
                                                <option value="Super Hit">Super Hit</option>
                                                <option value="Hit">Hit</option>
                                                <option value="Average">Average</option>
                                                <option value="Flop">Flop</option>

                                            </select>

                                            <div className="invalid-feedback">
                                                {errors.verdict}
                                            </div>

                                        </div>

                                        {/* Buttons */}
                                        <div className="col-12 mt-5">

                                            <div className="d-grid gap-3 d-md-flex justify-content-md-between">

                                                <button
                                                    type="button"
                                                    className="btn btn-outline-light px-4"
                                                    onClick={() => navigate('/view')}
                                                >
                                                    <i className="bi bi-arrow-left me-2"></i>
                                                    Back
                                                </button>

                                                <button
                                                    type="submit"
                                                    className="btn btn-danger px-5 fw-bold"
                                                >
                                                    <i className={`bi ${id ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
                                                    {id ? "Update Movie" : "Add Movie"}
                                                </button>

                                            </div>

                                        </div>

                                    </div>

                                </form>

                            </div>

                        </div>

                        <p className="text-center text-secondary mt-4">
                            <i className="bi bi-film me-2"></i>
                            MovieHub - Your Personal Movie Collection
                        </p>

                    </div>

                </div>

            </div>

            {/* Bootstrap Popup Modal */}
            {popup.show && (

                <div
                    className="modal show d-block"
                    tabIndex="-1"
                    role="dialog"
                    aria-modal="true"
                    style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
                >

                    <div className="modal-dialog modal-dialog-centered">

                        <div className="modal-content bg-dark text-white border-secondary shadow-lg">

                            <div className="modal-body text-center p-5">

                                <i className={`bi ${
                                    popup.type === 'success'
                                        ? 'bi-check-circle-fill text-success'
                                        : 'bi-x-circle-fill text-danger'
                                } display-1`}></i>

                                <h3 className="fw-bold mt-3">
                                    {popup.type === 'success' ? 'Success!' : 'Error!'}
                                </h3>

                                <p className="text-secondary mt-2">
                                    {popup.message}
                                </p>

                                <button
                                    className={`btn btn-${popup.type} px-5 mt-3`}
                                    onClick={() => {
                                        setPopup({ ...popup, show: false })
                                        if (popup.type === 'success') {
                                            navigate('/view')
                                        }
                                    }}
                                >
                                    OK
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>

    )
}

export default Form