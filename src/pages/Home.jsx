import React from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import images1 from "../assets/images/w1.png";
import images2 from "../assets/images/w2.png";
import img3 from "../assets/images/w3.png";
import "./Home.scss";
import Brand from "../components/Brand/Brand";
import MainСontainer from "../components/mainСontainer/mainСontainer";

export default function Home() {
  return (
    <div className="Home">
      <div className="home_page">
        <img src={images1} alt="" className="img1" />
        <div className="container">
          <img src={img3} className="img2" alt="" />
          <Header />
          <Brand />
          <MainСontainer />
        </div>
        <img src={images2} alt="" className="img1" />
      </div>

      <Footer />
    </div>
  );
}
