import React from "react";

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
        <a href="#">LOGIN</a>
      </div>
    </div>
  );
};

export default TopBar;