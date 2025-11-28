import React from "react";

import "../style/shopia.css";
import TopBar from "../component/TopBar";

const Home = () => {
  return (
    <div className="container">
        <TopBar/>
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