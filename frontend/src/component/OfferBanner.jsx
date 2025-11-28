import React from "react";
import tag1 from "../assets/sec1_images/sec1tag1.png";
import tag2 from "../assets/sec1_images/sec1tag2.png";
import tag3 from "../assets/sec1_images/sec1tag3.png";
import plane from "../assets/sec1_images/sec1tag1plane.png";
import timer from "../assets/sec1_images/sec1tag2timer.png";
import wheel from "../assets/sec1_images/sec1tag3wheel.png";

const OfferBanner = () => {
  return (
    <div className="banner">
      <div className="box-left">
        <img className="tag1" src={tag1} alt="" />
        <img className="plane" src={plane} alt="" />
        <h2>FREE SHIPPING</h2>
        <span id="txt1">In Order Min $200</span>
      </div>
      <div className="box-mid">
        <img className="tag2" src={tag2} alt="" />
        <img className="timer" src={timer} alt="" />
        <h2>30-DAYS RETURNS</h2>
        <span id="txt2">Money Back Guarantee</span>
      </div>
      <div className="box-right">
        <img className="tag3" src={tag3} alt="" />
        <img className="wheel" src={wheel} alt="" />
        <h2>24/7 SUPPORT</h2>
        <span id="txt3">Lifestyme Support</span>
      </div>
    </div>
  );
};

export default OfferBanner;