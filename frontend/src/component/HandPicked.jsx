import React from "react";
import shoe from "../assets/sec2_images/sec2shoe.png";
import shoeshw from "../assets/sec2_images/sec2shoesdw.png";
import plus1 from "../assets/sec2_images/sec2shoeplus1.png";
import plus2 from "../assets/sec2_images/sec2shoeplus2.png";
import brace from "../assets/sec2_images/sec2braslet.png";
import brd1 from "../assets/sec2_images/sec2brasletborder.png";
import mid from "../assets/sec2_images/sec2midgirl.png";
import brd2 from "../assets/sec2_images/sec2midborder.png";
import off from "../assets/sec2_images/sec2off.png";
import offbrd from "../assets/sec2_images/sec2offborder.png";
import purse from "../assets/sec2_images/sec2purse.png";
import pursebrd from "../assets/sec2_images/sec2purseborder.png";
import ylw1 from "../assets/sec2_images/sec2ylwdiamond1.png";
import ylw2 from "../assets/sec2_images/sec2ylwdiamond2.png";

const HandPicked = () => {
  return (
    <>
      <div className="main-head">
        <hr id="mainhr1" />
        <img id="mainicon1" src={ylw1} alt="icon" />
        <h2 id="mainh2">Hand Picked</h2>
        <img id="mainicon2" src={ylw2} alt="icon" />
        <hr id="mainhr2" />
      </div>

      <div className="main-imgsec">
        <div className="shoeimg">
          <img id="shoe" src={shoe} alt="shoe" />
          <img id="shoeshw" src={shoeshw} alt="shadow" />
          <img id="plus1" src={plus1} alt="plus" />
          <img id="plus2" src={plus2} alt="plus" />
          <button id="shopnowbtn">SHOP NOW</button>
        </div>

        <div className="braceleteimg">
          <img id="brace" src={brace} alt="bracelet" />
          <img id="brd1" src={brd1} alt="border" />
        </div>

        <div className="midimg">
          <img id="mid" src={mid} alt="model" />
          <img id="brd2" src={brd2} alt="border" />
        </div>

        <div className="offimg">
          <img id="off" src={off} alt="offer" />
          <img id="offbrd" src={offbrd} alt="border" />
        </div>

        <div className="purseimg">
          <img id="purse" src={purse} alt="purse" />
          <img id="pursebrd" src={pursebrd} alt="border" />
        </div>
      </div>
    </>
  );
};

export default HandPicked;