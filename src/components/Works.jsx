import React, { useState } from "react";
import WorksCard from "./WorksCard";
import worksStyle from "../styles/Works.module.css";

import moviesApi from "../assets/moviesApi.jpg";
import tech1 from "../assets/tech1.jpg";
import tech2 from "../assets/tech2.jpg";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

const Works = () => {

  const [moviesMaterials , setMovieMaterials] = useState([

    {
      id : 0 ,
      tool : "Local DataBase"
    } , 
    {
      id : 1 ,
      tool : "React-Router-Dom"
    } ,
    {
      id : 2 ,
      tool : "Rest API"
    } ,
     {
      id : 3 ,
      tool : "Local Storage"
     } ,
     {
      id : 4 ,
      tool : "Tailwind CSS"
     }

  ])

  const [toDoMaterials , setToDoMaterials] = useState([

     {
      id : 0 ,
      tool : "Local Storage"
     } ,
     {
      id : 1 ,
      tool : "Input Value Controler"
     } ,
     {
      id : 2 ,
      tool : "Tailwind CSS"
     }

  ])

  return (
    <div className={worksStyle.container}>
      <Link to="/movies">
      <Reveal delay={0}>
        <WorksCard image={moviesApi} title="Movie, Api Practice" materials={moviesMaterials}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi quis,
        odit nam aperiam fugiat optio libero. Nisi, minus officiis eius odio
        tempora velit fugit at,
        <br /> <br /> id labore ut libero reiciendis! Lorem ipsum dolor, sit
        amet consectetur adipisicing elit. Ipsa ducimus repudiandae eligendi
        veritatis dicta quo fuga fugiat autem tempore perspiciatis illo
        doloremque est labore, molestiae eius, voluptatum ex aut quibusdam.
        Lorem ipsum
        <br /> <br />
        dolor sit amet consectetur adipisicing elit. Consequatur neque ipsum
        eveniet eligendi dolores, dicta beatae? Velit iusto nemo praesentium
        architecto, ipsa excepturi facere quisquam, reprehenderit a cumque
        sapiente? Laudantium!
      </WorksCard>
      </Reveal>
      </Link>

      <div className={worksStyle.columnTwo}>
        <Link to="/toDoList">
        <Reveal delay={0.15}>
          <WorksCard image={tech1} title="To Do List" materials={toDoMaterials}>
          Marketing site and onboarding flow for a personal finance app
          targeting young professionals. Tailwind CSS + Alpine.js.
        </WorksCard>
        </Reveal>
        </Link>

        <Reveal delay={0.3}>
          <WorksCard image={tech2} title="Option 4" materials={moviesMaterials}>
          Bold editorial site for a Paris-based branding studio. Scroll-driven
          animations and custom cursor to match their premium positioning.
        </WorksCard>
        </Reveal>
      </div>
    </div>
  );
};

export default Works;
