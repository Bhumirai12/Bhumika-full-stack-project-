import React from "react";
import { Link } from "react-router-dom";


const TopBar = () => {
  return (
    <div className="top-bar">
      <div className="left">
        <i className="fas fa-phone"></i> Call +001 555 801
      </div>
      <div className="right">
        <a href="#">WELCOME MSG!</a>
        <a href="#">MY ACCOUNT</a>
        <a href="#">MY WHISTLIST</a>
        <Link to="/login">
          <button id="loginbtn">LOGIN</button>
        </Link>

         <Link to="/signup">
          <button id="signupbtn">SIGNUP</button>
        </Link> 
      </div>
    </div>
  );
};

export default TopBar;