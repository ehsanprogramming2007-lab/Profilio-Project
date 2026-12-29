import { useState } from "react";
import "./App.css";
import Menu from "./components/Menu";
import Hero from "./components/Hero";
import ServiceCard from "./components/ServiceCard";
import {
  LaptopMinimalCheck,
  CodeXml,
  ChevronsLeftRightEllipsis,
} from "lucide-react";
import aboutMeImg from "./assets/aboutMe.jpg";
import profile1 from "./assets/profile1.jpg";
import profile2 from "./assets/profile2.jpg";
import profile3 from "./assets/profile3.jpg";

import { Routes, Route, Link, useLocation } from "react-router-dom";
import Works from "./components/Works";
import Movies from "./components/Movies";
import ToDoList from "./components/ToDoList";
import MovieDetail from "./components/MovieDetail";
import Favorites from "./components/Favorites";
import ClientsCard from "./components/ClientsCard";
import { AnimatePresence } from "framer-motion";
import PageWrapper from "./components/PageWrapper";
import Reveal from "./components/Reveal"
import Contact from "./components/Contact"
import StockApi from "./components/StockApi";

function App() {
  const location = useLocation();

  const [light, setLight] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className={`${light ? "light" : "dark"}  body `}>
      <Menu
          light={light}
          setLight={setLight}
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
        />
      <header>
        
        <Hero
          light={light}
          setLight={setLight}
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
        />
      </header>

      <section id="services" className="servicesContainer">
        <section className="services">
          <div className="topServices">
            <span>WHAT I DO </span>
            <h1>Services</h1>
          </div>

          <div className="servicesCard">
            <Reveal delay={0}>
              <ServiceCard
              icon={<LaptopMinimalCheck size={30} />}
              title="UI/UX Design"
            >
              From wireframes to polished Figma prototypes. Intuitive, visually
              compelling interfaces that convert visitors into users and put
              usability first.
            </ServiceCard>
            </Reveal>

            <Reveal delay={0.15}>
              <ServiceCard icon={<CodeXml size={30} />} title="Frontend Dev">
              Production-grade code with Tailwind CSS and Alpine.js.
              Pixel-perfect, fully responsive, SEO-friendly and blazing fast —
              no bloat, no heavy frameworks.
            </ServiceCard>
            </Reveal>

            <Reveal delay={0.3}>
              <ServiceCard
              icon={<ChevronsLeftRightEllipsis size={30} />}
              title="Landing Pages"
            >
              High-converting pages for SaaS, apps and personal brands. Designed
              to communicate value instantly and drive action from the first
              scroll.
            </ServiceCard>
            </Reveal>
          </div>
        </section>
      </section>

      <section id="works" className="worksContainer">
        <div className="works">
          <div className="worksTop">
            <div className="worksTopLeft">
              <span>PORTFILIO</span>
              <h1>Selected work</h1>
            </div>

            <div className="worksTopRight">
              <ul>
                <li>
                  <Link to="/">Works</Link>
                </li>
                <li>
                  <Link to="/movies">Movies</Link>
                </li>
                <li>
                  <Link to="/toDoList">To Do List</Link>
                </li>
                <li>
                  <Link to="/stock">Stock Market</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="worksBottom">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route
                  path="/"
                  element={
                    <PageWrapper>
                      <Works />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/movies"
                  element={
                    <PageWrapper>
                      <Movies />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/toDoList"
                  element={
                    <PageWrapper>
                      <ToDoList />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/stock"
                  element={
                    <PageWrapper>
                      <StockApi/>
                    </PageWrapper>
                  }
                />
                <Route
                  path="/movie/:id"
                  element={
                    <PageWrapper>
                      <MovieDetail />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/favorites"
                  element={
                    <PageWrapper>
                      <Favorites />
                    </PageWrapper>
                  }
                />
              </Routes>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="aboutMeContainer" id="aboutMe">
        <div className="aboutMeInfo">
          <div className="aboutMeImage">
            <img src={aboutMeImg} alt="Profile" />
          </div>

          <div className="aboutMeParagraph">
            <div className="aboutMeParagraphTitle">
              <span>ABOUT ME</span>
              <h1>
                A bit about
                <br />
                who I am
              </h1>
            </div>

            <div>
              <p>
                I'm Ehsan, a freelance designer and frontend developer based in
                Qazvin with 5 years of experience shipping digital products for
                startups, agencies, and scale-ups across Aseia. I thrive at the
                intersection of great design and clean code.
                <br />
                <br />I believe great interfaces are invisible — they get out of
                the user's way. My work is fast, accessible and built to last.
                When I'm not coding, you'll find me hiking or hunting for a good
                espresso.
              </p>
            </div>

            <div className="aboutMeParagraphTools">
              <span>STACK & TOOLS</span>
              <ul>
                <li>Tailwind CSS</li>
                <li>JavaScript</li>
                <li>React JS</li>
                <li>HTML / CSS</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="clientsContainer" id="clientsContainer">
        <div className="clientsSubject">
          <span>SOCIAL PROOF</span>
          <h1>What clients say</h1>
        </div>

        <div className="clientsCards">
          <div className="clientCard">
            <Reveal delay={0}>
              <ClientsCard picture={profile1} name="Thomas Renault">
              "Ehsan delivered our redesign in record time and the quality blew
              us away. Our conversion rate jumped 28% in the first month.
              Absolutely recommend."
            </ClientsCard>
            </Reveal>
          </div>

          <div className="clientCard">
            <Reveal delay={0.15}>
              <ClientsCard picture={profile2} name="Sarah Müller">
              Working with Ehsan is a dream. He asks the right questions, moves
              fast, and the final result always exceeds what we imagined. Our
              best hire of 2024."
            </ClientsCard>
            </Reveal>
          </div>

          <div className="clientCard">
            <Reveal delay={0.3}>
              <ClientsCard picture={profile3} name="Camille Dufresne">
              "We had a tight deadline and a vague brief. Ehsan turned both into
              a polished site in under two weeks. Clean code, zero hand-holding
              needed."
            </ClientsCard>
            </Reveal>
          </div>
        </div>
      </section>


      <section className="contactContainer" id="contact">
        <Contact/>
      </section>

      <div>Create with react-router-dom / react-motion / tailwindCss / local-dataBase / json-server / rest-Api / axios/</div>

    </div>
  );
}

export default App;
