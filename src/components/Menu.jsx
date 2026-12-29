import React, { useState } from "react";
import logo from "../assets/logo.png";
import menuStyle from "../styles/Menu.module.css";

const Menu = ({ light, setLight, openMenu, setOpenMenu }) => {
  const themeHandler = () => {
    if (light === false) {
      setLight(true);
    } else {
      setLight(false);
    }
  };

  const menuHandler = () => {
    setOpenMenu((prev) => !prev);
  };

  const scrollToServices = () => {
  document.getElementById("services")?.scrollIntoView({
    behavior: "smooth",
  });
};

const scrollToWorks = () => {
  document.getElementById("works").scrollIntoView({
    behavior: "smooth"   
  })
} 

const scrollToAbout = () => {
  document.getElementById("aboutMe").scrollIntoView({
    behavior: "smooth"
  })
}

const scrollToReviews = () => {
  document.getElementById("clientsContainer")?.scrollIntoView({
    behavior: "smooth",
  });
};

const scrollToContact = () => {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth",
  })
}

  return (
    <div className={`${menuStyle.container}`}>
      <div className={menuStyle.menu}>
        <h1>Ehsan</h1>

        <ul
          className={`${openMenu ? "h-auto opacity-100 translate-x-0" : "overflow-clip opacity-0 -translate-x-100"}
          ${menuStyle.hambergureMenu}`}
        >
          <li onClick={scrollToServices}>Services</li>
          <li onClick={scrollToWorks}>Work</li>
          <li onClick={scrollToAbout}>About</li>
          <li onClick={scrollToReviews}>Reviews</li>
          <li>Blog</li>
          <li onClick={scrollToContact}>Contact</li>
          <button>
            Hire me <i className="bi bi-arrow-right"></i>
          </button>
        </ul>

        <div className={menuStyle.rightSide}>
          <i
            className={`${light ? "bi bi-moon" : "bi bi-brightness-high"} ${menuStyle.themeIcons}`}
            onClick={themeHandler}
          ></i>
          <i
            className={`${openMenu ? "bi bi-x-lg" : "bi bi-list"} ${menuStyle.menuIcon}`}
            onClick={menuHandler}
          ></i>
        </div>
      </div>
    </div>
  );
};

export default Menu;
