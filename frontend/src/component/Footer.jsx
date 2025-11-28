import React from "react";
import dropimg from "../assets/sec5_images/lastdropimg.png";
import visa from "../assets/sec5_images/Visa.png";
import mastercard from "../assets/sec5_images/Mastercard.png";
import amex from "../assets/sec5_images/American Express.png";
import discover from "../assets/sec5_images/Discover.png";

const Footer = () => {
  return (
    <footer className="endfooter">
      {/* Shops */}
      <div className="footer-section shops">
        <h3 className="endh1">SHOPS</h3>
        <ul className="ul1">
          <li><a href="#">New In</a></li>
          <li><a href="#">Women</a></li>
          <li><a href="#">Men</a></li>
          <li><a href="#">Shoes</a></li>
          <li><a href="#">Bags&nbsp;&&nbsp;Accessories</a></li>
          <li><a href="#">Top Brands</a></li>
          <li><a href="#">Sale&nbsp;&&nbsp;Special Offers</a></li>
          <li><a href="#">Lookbook</a></li>
        </ul>
      </div>

      {/* Information */}
      <div className="footer-section information">
        <h3 className="endh2">INFORMATION</h3>
        <ul className="ul2">
          <li><a href="#">About us</a></li>
          <li><a href="#">Customer&nbsp;Service</a></li>
          <li><a href="#">New&nbsp;Collection</a></li>
          <li><a href="#">Best&nbsp;Sellers</a></li>
          <li><a href="#">Manufacturers</a></li>
          <li><a href="#">Privacy&nbsp;Policy</a></li>
          <li><a href="#">Terms&nbsp;&&nbsp;Condition</a></li>
          <li><a href="#">Blog</a></li>
        </ul>
      </div>

      {/* Customer Service */}
      <div className="footer-section customer">
        <h3 className="endh3">CUSTOMER&nbsp;SERVICES</h3>
        <ul className="ul3">
          <li><a href="#">Search&nbsp;Terms</a></li>
          <li><a href="#">Advanced&nbsp;Search</a></li>
          <li><a href="#">Orders&nbsp;and&nbsp;Returns</a></li>
          <li><a href="#">Contact&nbsp;Us</a></li>
          <li><a href="#">RSS</a></li>
          <li><a href="#">Help&nbsp;&&nbsp;FAQs</a></li>
          <li><a href="#">Consultant</a></li>
          <li><a href="#">StoreLocations</a></li>
        </ul>
      </div>

      {/* Stay Connected */}
      <div className="footer-section connect">
        <h3 className="endh4">STAY CONNECTED</h3>
        <div className="social-icons">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-pinterest"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fa-solid fa-rss"></i></a>
        </div>

        <div className="newsletter">
          <p>SUBSCRIBE in OUR NEWS LETTER</p>
          <div className="inbtn">
            <input type="email" placeholder="Enter Your Email Address" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      <div className="lastctn">
        <p className="lastp">
          © 2015 Shophia Fashion Store Shopify. <br />
          All Rights Reserved. Ecommerce Software by Shopify. <br />
          Designed by Moccathemes.com
        </p>
      </div>

      <div className="drop">
        <img id="dropimg" src={dropimg} alt="Drop" />
      </div>

      <div className="lastlogo">
        <img id="lastlog1" src={visa} alt="Visa" />
        <img id="lastlog2" src={mastercard} alt="Mastercard" />
        <img id="lastlog3" src={amex} alt="Amex" />
        <img id="lastlog4" src={discover} alt="Discover" />
      </div>

      <div className="strip"></div>
    </footer>
  );
};

export default Footer;