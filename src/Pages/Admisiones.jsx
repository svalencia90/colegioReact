//import React from 'react'
import admisiones from "../assets/images/admisiones.jpg"
import "./Admisiones.css"

const Admisiones = () => {
  return (
    <section className="admisiones">

      <div className="admisiones-top">
        <div className="admisiones-cuadro">
          <img src={admisiones} alt="Presentación de admisiones" className="admisiones-img"/>
          <h2 >Admisiones 2027</h2>
        </div>

        <div className="admisiones-info">
          <h3 className="subtitulo">Proceso de admisión 2027</h3>
          <ol className="admisiones-pasos">
            <li>Diligencia el formulario de preinscripción.</li>
            <li>Entrega los documentos en secretaría.</li>
            <li>Asiste a la entrevista con el estudiante y el acudiente.</li>
            <li>Recibe la respuesta y formaliza la matrícula.</li>
          </ol>
        </div>

      </div>

      <h3 className="subtitulo">Documentos requeridos</h3>

        <table className="tabla-documentos">
          <thead>
            <tr>
              <th>Documento</th>
              <th>Observación</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Registro civil o tarjeta de identidad</td>
              <td>Copia legible</td>
            </tr>
            <tr>
              <td>Certificado de notas</td>
              <td>Último año cursado</td>
            </tr>
            <tr>
              <td>Paz y salvo</td>
              <td>Del colegio anterior</td>
            </tr>
            <tr>
              <td>Fotos 3x4</td>
              <td>Fondo blanco, 2 unidades</td>
            </tr>
          </tbody>

        </table>
      
    </section>
  )
}

export default Admisiones
