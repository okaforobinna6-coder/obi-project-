import { useState } from 'react'
import "./App.css";
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from "./assets/Pages/Home";
import Menu from "./assets/Pages/Menu";
import About from "./assets/Pages/About";
import Contact from "./assets/Pages/Contact";
import {Routes, Route } from "react-router-dom";



function App() {

  return <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Menu" element={<Menu/>} />
        <Route path="/About" element={<About/>} />
        <Route path="/Contact" element={<Contact/>} />
      </Routes>
      <Footer />
  
   
    </div>
  
}

export default App
