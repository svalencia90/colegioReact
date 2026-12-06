//import React from 'react'
import { Routes, Route } from "react-router-dom";
import Header from "./Componentes/Header/Header";
import Navbar from "./Componentes/Navbar/Navbar";
import Footer from "./Componentes/Footer/Footer";
import Home from "./Pages/Home";
import Nosotros from "./Pages/Nosotros";
import Admisiones from "./Pages/Admisiones";
import Contacto from "./Pages/Contacto";
import Programas from "./Pages/Programas";

const App = () => {
  return (
    <>
      <Header />
      <Navbar />

      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/programas" element={<Programas />} />
          <Route path="/admisiones" element={<Admisiones />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
};

export default App;
