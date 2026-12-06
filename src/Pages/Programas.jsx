//import React from 'react'
import "./Programas.css";
import primaria from "../assets/images/primaria.jpg";
import secundaria from "../assets/images/secundaria.jpg";
import media from "../assets/images/media.jpg";

const Programas = () => {
  return (
    <section className="programas">
      <h3 className="subtitulo">Nuestros programas</h3>

      <div className="tarjetas-grid">
        <article className="tarjeta-programa">
          <img src={primaria} alt="Estudiantes de primaria" className="programa-img"/>
          <div className="programa-info">
            <h4 className="tarjeta-programa--subtitulo">Primaria</h4>
            <p>Grados 1° a 5°. Lectura, matemáticas y exploración del entorno</p>
          </div>
        </article>

        <article className="tarjeta-programa">
          <img src={secundaria} alt="Estudiante de secundaria" className="programa-img" />
          <div className="programa-info">
            <h4 className="tarjeta-programa--subtitulo">Secundaria</h4>
            <p>Grados 6° a 9°. Ciencias, inglés y pensamiento computacional</p>
          </div>
        </article>

        <article className="tarjeta-programa">
          <img src={media} alt="Estudiantes de media técnica" className="programa-img"/>
          <div className="programa-info">
            <h4 className="tarjeta-programa--subtitulo">Media técnica</h4>
            <p>
              Grados 10° y 11°. Con énfasis en desarrollo de software, en
              articulación con el SENA
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Programas;
