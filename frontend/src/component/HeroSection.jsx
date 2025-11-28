import React from "react";
import mainImg from "../assets/sec1_images/sec1main.png";
import whiteDiamond from "../assets/sec1_images/sec1whitedaimond.png";
import blackDiamond from "../assets/sec1_images/sec1blackdaimond.png";

const HeroSection = () => {
  return (
    <section className="imgsec">
      <img id="main-img" src={mainImg} alt="Main Banner" />

      <div className="outerborder">
        <div className="innerborder">
          <div className="inner-ctn">
            <h3>MID-SEASON</h3>
            <h1>SALE</h1>
            <div className="upto">
              <hr id="hr1" />
              <h2>UP TO</h2>
              <hr id="hr2" />
            </div>
            <h2 id="offper">50% OFF</h2>
          </div>
        </div>
      </div>

      <button className="shop-now">SHOP NOW</button>

      <div className="diamond-icn">
        <img id="img1" src={whiteDiamond} alt="" />
        <img id="img2" src={blackDiamond} alt="" />
        <img id="img3" src={whiteDiamond} alt="" />
        <img id="img4" src={whiteDiamond} alt="" />
      </div>
    </section>
  );
};

export default HeroSection;