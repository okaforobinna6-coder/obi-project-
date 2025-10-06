import React from 'react';
import {Link} from 'react-router-dom';



function Home() {
  return (
    <div className="Home" style={{ backgroundColor:'blue'}}>
      <div 
      className="headerContainer">
        <h1>Xisco's Pizzeria</h1>
        <p>PIZZA TO FIT ANY TASTE</p>
        <button>ORDER NOW</button>
      </div>
    </div>
  )
}

export default Home
