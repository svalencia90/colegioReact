//import React from 'react'
import logo from "../../assets/images/logo.png";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-contenido">
        <img src={logo} alt="Logo Colegio Horizonte" />

        <div>
          <h1>Colegio Horizonte</h1>
          <p>Educamos para transformar el futuro</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
