import React from "react";
import b1 from "../assets/sec3_images/sec3brand1.png";
import b2 from "../assets/sec3_images/sec3brand2.png";
import b3 from "../assets/sec3_images/sec3brand3.png";
import b4 from "../assets/sec3_images/sec3brand4.png";
import b5 from "../assets/sec3_images/sec3brand5.png";
import b6 from "../assets/sec3_images/sec3brand6.png";

const Brands = () => {
  const brands = [b1, b2, b3, b4, b5, b6];

  return (
    <>
      <section className="brands">
        <hr id="hr5" />
        <h2 className="brand-title">Our Brands</h2>
        <hr id="hr6" />
      </section>

      <section className="logos">
        {brands.map((brand, index) => (
          <div key={index} className={log${index + 1}}>
            <img src={brand} alt={Brand ${index + 1}} className={logimg${index + 1}} />
          </div>
        ))}
      </section>
    </>
  );
};

export default Brands;