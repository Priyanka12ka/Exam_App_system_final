import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../assets/Logo.jpg';
import './navbar.css';

const Navbar = () => {
  return (
   <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid d-flex justify-content-between align-items-center">


        <div className="d-flex align-items-center">
          <img src={Logo} alt="logo"  style={{ height: "40px", width: "150px" }} className="me-3" />
          <span className="navbar-brand mb-0 h1">Smart Assess</span>
        </div>

        <ul className="navbar-nav d-flex flex-row align-items-center gap-4 mb-0">
          <li className="nav-item">
            <Link className="nav-link" to="/Home">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/about">About</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/contact">Contact</Link>
          </li>

          <li className="nav-item dropdown">
            <button
              className="btn btn-outline-primary dropdown-toggle"
              type="button"
              id="loginDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Login
            </button>
            <ul className="dropdown-menu" aria-labelledby="loginDropdown">
              <li><Link className="dropdown-item" to="/admin-login">Admin</Link></li>

              <li><Link className="dropdown-item" to="/student-login">Student</Link></li>
            </ul>
          </li>
          <li className="nav-item dropdown">
            <button
              className="btn btn-outline-primary dropdown-toggle"
              type="button"
              id="registerDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Register
            </button>
            <ul className="dropdown-menu" aria-labelledby="registerDropdown">
              <li>
                <Link className="dropdown-item" to="/student-register">Student</Link>
              </li>

            </ul>
          </li>

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
