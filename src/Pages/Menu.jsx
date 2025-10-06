import React from 'react';
import { MenuList } from '../Helpers/MenuList';
import MenuItem from '../Components/MenuItem';
import "../assets/Styles/Menu.css";

function Menu() {
  return (
    <div className="Menu">
        <h1 className="menuTitle"> Our Menu </h1>
        <div className="menuList">
            {MenuList.map((MenuItem, key) => {
            return (
            <MenuItem 
            key={key}
            image={MenuItem.image} 
            name={MenuItem.name} 
            price={MenuItem.price}
            /> 
            );
        })} 
        </div>
      </div>
  )
}

export default Menu
