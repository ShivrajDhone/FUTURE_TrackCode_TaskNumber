import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-light custom-navbar">
            <div className="container">
                {/* Logo */}
                <Link className="navbar-brand logo-text" to="/">
                    Portfolio
                </Link>

                {/* Toggle Button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navbar Links */}
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link className="nav-link active" to="/">
                                Home
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/skills">
                                Skills
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/resume">
                                Resume
                            </Link>
                        </li>
                         <li className="nav-item">
                            <Link className="nav-link" to="/resume">
                                Projects
                            </Link>
                        </li>
                         <li className="nav-item">
                            <Link className="nav-link" to="/resume">
                                Achievments
                            </Link>
                        </li>
                          <li className="nav-item">
                            <Link className="nav-link" to="/contact">
                                Contact
                            </Link>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
