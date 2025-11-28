import React from "react";
import cd1 from "../assets/sec3_images/sec3card1.png";
import cd2 from "../assets/sec3_images/sec3card2.png";
import cd3 from "../assets/sec3_images/sec3card3.png";
import cd4 from "../assets/sec3_images/sec3card4.png";
import cd5 from "../assets/sec3_images/sec3card5.png";
import cd6 from "../assets/sec3_images/sec3card6.png";
import cd7 from "../assets/sec3_images/sec3card7.png";
import cd8 from "../assets/sec3_images/sec3card8.png";
import orangeBtn from "../assets/sec3_images/sec3orangebtn.png";
import blackBtn from "../assets/sec3_images/sec3blackbtn.png";

const Collection = () => {
  const cards = [
    { img: cd1, discount: "20%", tag: orangeBtn },
    { img: cd2, tag: blackBtn },
    { img: cd3, tag: blackBtn },
    { img: cd4, discount: "40%", tag: blackBtn },
    { img: cd5, discount: "20%", tag: orangeBtn },
    { img: cd6, tag: blackBtn },
    { img: cd7, tag: blackBtn },
    { img: cd8, discount: "40%", tag: blackBtn },
  ];

  return (
    <main className="container">
      {/* Section Header */}
      <section className="collection">
        <hr id="hr3" />
        <h2 className="section-title">Summer Collection</h2>
        <hr id="hr4" />
      </section>

      {/* Product Cards */}
      <section className="cards">
        {cards.map((card, index) => (
          <div key={index} className={card card${index + 1}}>
            <img src={card.img} alt={Product ${index + 1}} />
            {card.discount && (
              <span className="discount-logo">{card.discount}</span>
            )}
            <img src={card.tag} alt="tag" className="cardtags" />
            <button className="cardbtn">+ ADD TO CART</button>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Collection;