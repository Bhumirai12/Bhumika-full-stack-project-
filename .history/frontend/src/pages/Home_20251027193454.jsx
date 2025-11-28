import React from "react";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import OfferBanner from "../components/OfferBanner";
import HandPicked from "../components/HandPicked";
import Collection from "../components/Collection";
import Brands from "../components/Brands";
import Reviews from "../components/Reviews";
import Footer from "../components/Footer";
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