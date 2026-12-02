
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteMovie, getAllList } from './apiConfig';

function View() {

    const [movies, setMovies] = useState([])
    const [search, setSearch] = useState('')
    const [showPopup, setShowPopup] = useState(false)
    const [popupMessage, setPopupMessage] = useState('')
    const [popupType, setPopupType] = useState('success')
    const [deleteId, setDeleteId] = useState(null)

    const navigate = useNavigate();

    const fetchData = () => {
        getAllList()
            .then((res) => setMovies(res.data))
            .catch(() => {
                showMessage("Failed to fetch movies", "danger")
            });
    }

    const showMessage = (message, type = 'success') => {
        setPopupMessage(message)
        setPopupType(type)
        setShowPopup(true)
    }

    const handleDelete = (id) => {
        setDeleteId(id)
        setPopupMessage("Are you sure you want to delete this movie?")
        setPopupType('confirm')
        setShowPopup(true)
    }

    const confirmDelete = () => {
        deleteMovie(deleteId)
            .then(() => {
                setPopupMessage("Movie Deleted Successfully!")
                setPopupType('success')
                setShowPopup(true)
                setDeleteId(null)
                fetchData()
            })
            .catch(() => {
                setDeleteId(null)
                showMessage("Failed to Delete Movie", "danger")
            })
    }

    const handlePopupOK = () => {
        setShowPopup(false)
        setDeleteId(null)
    }

    useEffect(() => {
        fetchData();
    }, [])

    const filteredMovies = movies.filter((m) =>
        m.title.toLowerCase().includes(search.toLowerCase()) ||
        m.lead.toLowerCase().includes(search.toLowerCase())
    )

    const getVerdictColor = (verdict) => {
        switch (verdict?.toLowerCase()) {
            case 'blockbuster':
                return 'success';
            case 'super hit':
                return 'primary';
            case 'hit':
                return 'info';
            case 'average':
                return 'warning';
            case 'flop':
                return 'danger';
            default:
                return 'secondary';
        }
    }

    return (

        <div className="container-fluid bg-dark text-white min-vh-100 py-5">

            <div className="container">

                {/* Page Heading */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">

                    <div>
                        <h1 className="fw-bold">
                            <i className="bi bi-collection-play text-danger me-2"></i>
                            Movie Collection
                        </h1>

                        <p className="text-secondary mb-0">
                            Manage and explore your favourite movies
                        </p>
                    </div>

                    <button
                        className="btn btn-danger mt-3 mt-md-0"
                        onClick={() => navigate('/add')}
                    >
                        <i className="bi bi-plus-circle me-2"></i>
                        Add New Movie
                    </button>

                </div>

                {/* Movie Count */}
                <div className="row g-3 mb-4">

                    <div className="col-12 col-md-4">
                        <div className="card bg-secondary bg-opacity-10 border-secondary text-white">
                            <div className="card-body d-flex align-items-center justify-content-between">

                                <div>
                                    <p className="text-secondary mb-1">Total Movies</p>
                                    <h2 className="fw-bold mb-0">{movies.length}</h2>
                                </div>

                                <i className="bi bi-film text-danger display-5"></i>

                            </div>
                        </div>
                    </div>

                </div>

                {/* Search Bar */}
                <div className="row mb-4">

                    <div className="col-12 col-md-6 col-lg-4">

                        <div className="input-group">

                            <span className="input-group-text bg-secondary bg-opacity-10 text-white border-secondary">
                                <i className="bi bi-search"></i>
                            </span>

                            <input
                                type="text"
                                className="form-control bg-secondary bg-opacity-10 text-white border-secondary"
                                placeholder="Search by movie or lead..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                        </div>

                    </div>

                </div>

                {/* Movie Table */}
                <div className="card bg-secondary bg-opacity-10 border-secondary shadow-lg">

                    <div className="card-body p-0">

                        <div className="table-responsive">

                            <table className="table table-dark table-hover align-middle text-center mb-0">

                                <thead>
                                    <tr>
                                        <th className="py-3">#</th>
                                        <th className="py-3 text-start">Movie Title</th>
                                        <th className="py-3">Release Year</th>
                                        <th className="py-3">Lead Actor</th>
                                        <th className="py-3">Collection</th>
                                        <th className="py-3">Verdict</th>
                                        <th className="py-3">Rating</th>
                                        <th className="py-3">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {
                                        filteredMovies.length > 0 ? (

                                            filteredMovies.map((m, index) => (

                                                <tr key={m.id}>

                                                    <td>{index + 1}</td>

                                                    <td className="text-start fw-semibold">
                                                        <i className="bi bi-film text-danger me-2"></i>
                                                        {m.title}
                                                    </td>

                                                    <td>{m.year}</td>

                                                    <td>{m.lead}</td>

                                                    <td>
                                                        ₹ {m.collection}
                                                    </td>

                                                    <td>
                                                        <span className={`badge bg-${getVerdictColor(m.verdict)}`}>
                                                            {m.verdict}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <span className="text-warning fw-bold">
                                                            <i className="bi bi-star-fill me-1"></i>
                                                            {m.rating}/10
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <div className="d-flex justify-content-center gap-2">

                                                            <button
                                                                className="btn btn-sm btn-outline-info"
                                                                title="Edit Movie"
                                                                onClick={() => navigate(`/edit/${m.id}`)}
                                                            >
                                                                <i className="bi bi-pencil-square"></i>
                                                            </button>

                                                            <button
                                                                className="btn btn-sm btn-outline-danger"
                                                                title="Delete Movie"
                                                                onClick={() => handleDelete(m.id)}
                                                            >
                                                                <i className="bi bi-trash"></i>
                                                            </button>

                                                        </div>
                                                    </td>

                                                </tr>

                                            ))

                                        ) : (

                                            <tr>
                                                <td colSpan="8" className="py-5">

                                                    <i className="bi bi-film display-3 text-secondary"></i>

                                                    <h4 className="mt-3">
                                                        {search ? "No Movies Found" : "Your Collection is Empty"}
                                                    </h4>

                                                    <p className="text-secondary">
                                                        {search
                                                            ? "Try searching with another movie title or actor."
                                                            : "Start building your collection by adding your favourite movies."}
                                                    </p>

                                                    {!search && (
                                                        <button
                                                            className="btn btn-danger"
                                                            onClick={() => navigate('/add')}
                                                        >
                                                            <i className="bi bi-plus-circle me-2"></i>
                                                            Add Your First Movie
                                                        </button>
                                                    )}

                                                </td>
                                            </tr>

                                        )
                                    }

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

                {/* Footer */}
                <div className="text-center mt-4">
                    <p className="text-secondary">
                        <i className="bi bi-film me-2"></i>
                        MovieHub - Your Personal Movie Collection
                    </p>
                </div>

            </div>

            {/* Custom Bootstrap Popup */}
            {showPopup && (
                <div
                    className="modal show d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content bg-dark text-white border-secondary">

                            <div className="modal-header border-secondary">
                                <h5 className="modal-title">
                                    {popupType === 'confirm'
                                        ? 'Confirm Delete'
                                        : popupType === 'danger'
                                            ? 'Error'
                                            : 'Success'}
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close btn-close-white"
                                    onClick={handlePopupOK}
                                ></button>
                            </div>

                            <div className="modal-body text-center py-4">
                                <i className={`bi ${
                                    popupType === 'confirm'
                                        ? 'bi-question-circle text-warning'
                                        : popupType === 'danger'
                                            ? 'bi-exclamation-circle text-danger'
                                            : 'bi-check-circle text-success'
                                } display-3 mb-3`}></i>

                                <p className="mb-0">{popupMessage}</p>
                            </div>

                            <div className="modal-footer border-secondary justify-content-center">

                                {popupType === 'confirm' ? (
                                    <>
                                        <button
                                            className="btn btn-secondary"
                                            onClick={handlePopupOK}
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            className="btn btn-danger"
                                            onClick={confirmDelete}
                                        >
                                            Yes, Delete
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        className="btn btn-danger px-4"
                                        onClick={handlePopupOK}
                                    >
                                        OK
                                    </button>
                                )}

                            </div>

                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}

export default View
