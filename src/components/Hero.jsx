import React from "react";
import profile from "../assets/profile.jpg";
import heroStyle from "../styles/Hero.module.css";
const Hero = ({ light, setLight, openMenu, setOpenMenu }) => {
  return (
    <div className={`${heroStyle.hero} `}>
      <div className={heroStyle.leftPart}>
        <div className={heroStyle.leftTop}>
          <h1>
            Hi, I'm <span>Ehsan</span>
          </h1>
          <p>
            Freelance UI/UX Designer & Frontend Developer. I design and build
            digital products that people love to use — fast, clean, and
            accessible.
          </p>
          <div className={heroStyle.btns}>
            <button>
              View my work <i className="bi bi-chevron-down"></i>
            </button>
            <button>Get in touch</button>
          </div>
        </div>

        <div className={heroStyle.leftBottom}>
          <ul>
            <li>
              34+ <span>Projects done</span>
            </li>
            <li>
              21+ <span>Happy clients</span>
            </li>
            <li>
              5y <span>Experience</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={heroStyle.rightPart}>
        <img src={profile} alt="Profile" />
      </div>
    </div>
  );
};

export default Hero;
