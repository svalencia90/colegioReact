//import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='navbar'>
        <NavLink to="/">Inicio</NavLink>    
        <NavLink to="/admisiones">Admisiones</NavLink> 
        <NavLink to="/contacto">Contacto</NavLink>  
        <NavLink to="/nosotros">Nosotros</NavLink>  
        <NavLink to="/programas">Programas</NavLink>  
    </nav>
      
  )
}

export default Navbar
