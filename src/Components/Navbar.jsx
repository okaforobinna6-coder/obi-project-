import React from 'react';
import pizzaLogo from "../assets/Images/pizzaLogo.png";
import { Link } from 'react-router-dom'; 
import "../assets/Styles/Navbar.css";


function Navbar ()  {
  return (
    <div className="Navbar">
        <div className="leftSide">
          <img src={pizzaLogo}/>
          </div>
        <div className="rightSide">
          <Link to="/"> Home </Link>
          <Link to="/Menu"> Menu </Link>
          <Link to="/About"> About </Link>
          <Link to="/Contact"> Contact </Link>
          
        </div>
      
    </div>
  )
}

export default Navbar
