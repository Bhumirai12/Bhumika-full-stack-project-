import React from "react";
import TopBar from "../component/TopBar";
import Navbar from "../component/Navbar";
import HeroSection from "../component/HeroSection";
import OfferBanner from "../component/OfferBanner";
import HandPicked from "../component/HandPicked";
import Collection from "../component/Collection";
import Brands from "../component/Brands";
import Reviews from "../component/Reviews";
import Footer from "../component/Footer";
import "../styles/shopia.css";

const Home = () => {
  return (
    <div className="container">
      <TopBar />
      <Navbar />
      <HeroSection />
      <OfferBanner />
      <HandPicked />
      {/* <Collection />
      <Brands /> */}
      <Reviews />
      <Footer />
    </div>
  );
};

export default Home;