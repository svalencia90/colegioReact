//import React from 'react'

import historia from "../assets/images/historia.jpg";
import "./Nosotros.css";

const Nosotros = () => {
  return (
    <section className="nosotros">
      <div className="nosotros-intro">
        <div className="nosotros-historia">
          <img
            src={historia}
            alt="Imagen historia colegio"
            className="nosotros-img"
          />
          <h2>Nuestra historia</h2>
        </div>

        <div className="nosotros-quienes">
          <h3 className="subtitulo">Quiénes somos</h3>
          <p>
            El Colegio Horizonte nació en 2001 como una apuesta de la comunidad
            por una educación de calidad en el Cauca.
          </p>
        </div>
      </div>

      <div className="tarjetas-grid">
        <article className="tarjeta-nosotros">
          <h4 className="tarjeta-nosotros--subtitulo">Misión</h4>
          <p>
            Formar personas íntegras, críticas y competentes que aporten al
            desarrollo de su región.
          </p>
        </article>

        <article className="tarjeta-nosotros">
          <h4 className="tarjeta-nosotros--subtitulo">Visión</h4>
          <p>
            En 2030 ser reconocidos como el colegio líder en innovación
            educativa del suroccidente colombiano.
          </p>
        </article>

        <article className="tarjeta-nosotros">
          <h4 className="tarjeta-nosotros--subtitulo">Valores</h4>
          <ul>
            <li>Respeto</li>
            <li>Responsabilidad</li>
            <li>Solidaridad</li>
          </ul>
        </article>
      </div>
    </section>
  );
};

export default Nosotros;
