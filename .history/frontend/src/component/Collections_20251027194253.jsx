import React from "react";

// Import images
import card1 from "../assets/sec3_images/sec3card1.png";
import card2 from "../assets/sec3_images/sec3card2.png";
import card3 from "../assets/sec3_images/sec3card3.png";
import card4 from "../assets/sec3_images/sec3card4.png";
import card5 from "../assets/sec3_images/sec3card5.png";
import card6 from "../assets/sec3_images/sec3card6.png";
import card7 from "../assets/sec3_images/sec3card7.png";
import card8 from "../assets/sec3_images/sec3card8.png";

import orangeBtn from "../assets/sec3_images/sec3orangebtn.png";
import blackBtn from "../assets/sec3_images/sec3blackbtn.png";

import brand1 from "../assets/sec3_images/sec3brand1.png";
import brand2 from "../assets/sec3_images/sec3brand2.png";
import brand3 from "../assets/sec3_images/sec3brand3.png";
import brand4 from "../assets/sec3_images/sec3brand4.png";
import brand5 from "../assets/sec3_images/sec3brand5.png";
import brand6 from "../assets/sec3_images/sec3brand6.png";

const Collection = () => {
  return (
    <main className="container">
      {/* Card Section Header */}
      <section className="collection">
        <hr id="hr3" />
        <h2 className="section-title">Summer Collection</h2>
        <hr id="hr4" />
      </section>

      {/* Cards Section */}
      <section className="cards">
        {/* First Row */}
        <div className="carda">
          <div className="card1">
            <img id="cdimg1" src={card1} alt="Card 1" />
            <span className="discount-logo">20%</span>
            <img src={orangeBtn} alt="offer" className="cardtags1" />
            <button className="cardbtn">+ ADD TO CART</button>
          </div>

          <div className="card2">
            <img id="cdimg2" src={card2} alt="Card 2" />
            <img src={blackBtn} alt="offer" className="cardtags2" />
            <button className="cardbtn">+ ADD TO CART</button>
          </div>

          <div className="card3">
            <img id="cdimg3" src={card3} alt="Card 3" />
            <img src={blackBtn} alt="offer" className="cardtags2" />
            <button className="cardbtn">+ ADD TO CART</button>
          </div>

          <div className="card4">
            <img id="cdimg4" src={card4} alt="Card 4" />
            <span className="discount-logo">40%</span>
            <img src={blackBtn} alt="offer" className="cardtags2" />
            <button className="cardbtn">+ ADD TO CART</button>
          </div>
        </div>

        {/* Second Row */}
        <div className="cardb">
          <div className="card5">
            <img id="cdimg5" src={card5} alt="Card 5" />
            <span className="discount-logo">20%</span>
            <img src={orangeBtn} alt="offer" className="cardtags1" />
            <button className="cardbtn">+ ADD TO CART</button>
          </div>

          <div className="card6">
            <img id="cdimg6" src={card6} alt="Card 6" />
            <img src={blackBtn} alt="offer" className="cardtags2" />
            <button className="cardbtn">+ ADD TO CART</button>
          </div>

          <div className="card7">
            <img id="cdimg7" src={card7} alt="Card 7" />
            <img src={blackBtn} alt="offer" className="cardtags2" />
            <button className="cardbtn">+ ADD TO CART</button>
          </div>

          <div className="card8">
            <img id="cdimg8" src={card8} alt="Card 8" />
            <span className="discount-logo">40%</span>
            <img src={blackBtn} alt="offer" className="cardtags2" />
            <button className="cardbtn">+ ADD TO CART</button>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="brands">
        <hr id="hr5" />
        <h2 className="brand-title">Our Brands</h2>
        <hr id="hr6" />
      </section>

      <section className="logos">
        <div className="log1"><img className="logimg1" src={brand1} alt="Brand 1" /></div>
        <div className="log2"><img className="logimg2" src={brand2} alt="Brand 2" /></div>
        <div className="log3"><img className="logimg3" src={brand3} alt="Brand 3" /></div>
        <div className="log4"><img className="logimg4" src={brand4} alt="Brand 4" /></div>
        <div className="log5"><img className="logimg5" src={brand5} alt="Brand 5" /></div>
        <div className="log6"><img className="logimg6" src={brand6} alt="Brand 6" /></div>
      </section>
    </main>
  );
};

export default Collection;
