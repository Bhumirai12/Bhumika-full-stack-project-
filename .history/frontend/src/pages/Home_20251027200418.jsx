import React from "react";

import "../style/shopia.css";
import TopBar from "../component/TopBar";
import Navbar from "../component/Navbar";
import HeroSection from "../component/HeroSection";
import OfferBanner from "../component/OfferBanner";
import HandPicked from "../component/HandPicked";
import Reviews from "../component/Reviews";
import Footer from "../component/Footer";
import Collection from "../component/Collections";

const Home = () => {
  return (
    <div className="container">
        <TopBar/>
        <Navbar/>
        <HeroSection/>
        <OfferBanner/>
        <HandPicked/>
        <Collection/>
        <Reviews/>
        <Footer/>
        
    </div>
  );
};

export default Home;