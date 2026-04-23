import React from "react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import img5 from "../assets/img5.png";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="content">
        <div>
          <div className="content-header">
            <span>POPULAR THIS WEEK</span>
            <div className="content-header-arrows">
              <svg
                width="38"
                height="38"
                viewBox="0 0 38 38"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="19"
                  cy="19"
                  r="18.2875"
                  transform="rotate(-180 19 19)"
                  stroke="#A7A6A6"
                  strokeWidth="1.425"
                />
                <path
                  d="M21.6916 27.075L23.5892 25.1774L17.4253 19L23.5892 12.8226L21.6916 10.925L13.6166 19L21.6916 27.075Z"
                  fill="#A7A6A6"
                />
              </svg>
              <svg
                width="41"
                height="41"
                viewBox="0 0 41 41"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="20.5"
                  cy="20.5"
                  r="19.7313"
                  stroke="white"
                  strokeWidth="1.5375"
                />
                <path
                  d="M17.5959 11.7875L15.5485 13.8349L22.199 20.5L15.5485 27.1651L17.5959 29.2125L26.3084 20.5L17.5959 11.7875Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>
          <div className="content-bottom">
          <div className="content-images">
            <img src={img1} alt="Breaking bad" />
            <img src={img2} alt="The rain" />
            <img src={img3} alt="Life in a year" />
            <img src={img4} alt="money heist: korea" />
            <img src={img5} alt="squid hame" />
            <div className="content-age">
              <div className="content-age-red">
                <div className="content-age-gray"><span>16+</span></div>
              </div>
            </div>
            </div>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
