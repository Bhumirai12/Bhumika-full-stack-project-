import React from "react";
import logo from "../assets/sec1_images/Shophia.png";

const Navbar = () => {
  return (
    <header>
      <nav className="navbar">
        <ul className="nav-left">
          <li><a href="#">Home</a></li>
          <li><a href="#">Gallery</a></li>
          <li><a href="#">Categories</a></li>
          <li><a href="#">Pages</a></li>
        </ul>

        <div id="shopialogo">
          <img src={logo} alt="Shophia Logo" />
        </div>

        <div className="nav-right">
          <div className="social-navbar">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-pinterest"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
          <select className="currency">
            <option>RUPIAH</option>
          </select>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;