//import React from 'react'
import { Link } from "react-router-dom";
import panoramica from "../assets/images/panoramica.jpg";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <div className="hero-contenedor">
        <div className="hero">
          <img src={panoramica} alt="Fachada de colegio" className="hero-img" />
          <div className="hero-texto">
            <h2>Bienvenidos al Colegio Horizonte</h2>
            <p>
              Más de 25 años formando niños y jóvenes con valores, ciencia y
              tecnología.
            </p>
            <Link to="/Admisiones" className="boton"> Inscríbete ahora</Link>
          </div>
        </div>
      </div>

      <h3 className="subtitulo">¿Por qué elegirnos?</h3>
      
      <div className="tarjetas-grid">

        <article className="tarjeta">
          <h4>Docentes calificados</h4>
          <p>Profesores con formación de posgrado y actualización constante</p>
        </article>

        <article className="tarjeta">
          <h4>Laboratorios modernos</h4>
          <p>Salas de sistemas, robótica y ciencias naturales</p>
        </article>

        <article className="tarjeta">
          <h4>Formación integral</h4>
          <p>Arte, deporte y convivencia como parte del día a día</p>
        </article>

      </div>

    </div>
  );
};

export default Home
