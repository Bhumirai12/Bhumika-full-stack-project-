import React from "react";

import "../style/shopia.css";
import TopBar from "../component/TopBar";
import Navbar from "../component/Navbar";
import HeroSection from "../component/HeroSection";
import OfferBanner from "../component/OfferBanner";
import HandPicked from "../component/HandPicked";
import Reviews from "../component/Reviews";
import Footer from "../component/Footer";

const Home = () => {
  return (
    <div className="container">
        <TopBar/>
        <Navbar/>
        <HeroSection/>
        <OfferBanner/>
        <HandPicked/>
        <Reviews/>
        <Footer/>
      {/* <Collection />
      <Brands /> */}
      <Reviews />
      <Footer />
    </div>
  );
};

export default Home;