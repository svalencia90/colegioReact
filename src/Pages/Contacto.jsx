//import React from 'react'
import contacto from "../assets/images/contacto.jpg"
import "./Contacto.css"

const Contacto = () => {
  return (
    <section className="contacto">
     
     <div className="contacto-info">
        <div className="contacto-cuadro">
          <img src={contacto} alt="Imagen de contacto" className="contacto-img" />
          <h2>Contáctanos</h2>  
        </div>

        <p>Escríbenos y te responderemos en menos de 24 horas hábiles.</p>

      </div>

      <form className="contacto-form">
        <label htmlFor="nombre">Nombre completo</label>
        <input id="nombre" type="text" required placeholder="Escriba su nombre aquí" />
        
        <label htmlFor="correo">Correo electrónico</label>
        <input id="correo" type="email" required placeholder="ejemplo@gmail.com" />

        <label htmlFor="asunto">Asunto</label>
        <select id="asunto" defaultValue="Información general">
          <option value="Información general">Información general</option>
          <option value="Admisiones">Admisiones</option>
          <option value="Programas académicos">Programas académicos</option>
        </select>

        <label htmlFor="mensaje">Mensaje</label>
        <textarea id="mensaje" required placeholder="Escriba su mensaje..."></textarea>

        <button type="submit" className="boton">Enviar</button>

      </form>
      
    </section>
  );
};

export default Contacto;
