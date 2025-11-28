import React from "react";
import footimg1 from "../assets/sec4_images/sec4footimg1.png";
import footgirl from "../assets/sec4_images/sec4footgirl.png";
import footboy from "../assets/sec4_images/sec4footboy.png";

const Reviews = () => {
  return (
    <section className="main-footer">
      <div className="customers">
        <hr id="hr9" />
        <h2 className="customer-title">Customer Says</h2>
        <hr id="hr10" />
      </div>

      <section className="review">
        <img id="footimg1" src={footimg1} alt="frame" />
        <img id="footgirl" src={footgirl} alt="review girl" />

        <div className="review1">
          <h5 id="footh5">
            Sed ut perspiciatis <br />
            unde omnis iste natus error section <br />
            voluptatem accusantium doloremque
          </h5>
          <h3 id="footh3">Sandra Dewi</h3>
          <h6 id="footh6">FASHION STYLISH</h6>
        </div>

        <div className="review2">
          <h5 id="footh7">
            Sed ut perspiciatis <br />
            unde omnis iste natus error section <br />
            voluptatem accusantium doloremque
          </h5>
          <h3 id="footh8">Shaheer Sheikh</h3>
          <h6 id="footh9">DESIGNER</h6>
        </div>

        <img id="footboy" src={footboy} alt="review boy" />
      </section>
    </section>
  );
};

export default Reviews;