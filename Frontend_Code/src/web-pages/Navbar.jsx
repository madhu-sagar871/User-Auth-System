import React from 'react';
import "./Navbar.css";
import { NavLink } from 'react-router-dom';
import notesImage from "../assets/notes_image.jpg";

const Navbar = () => {
  return (
    <div className="navbar">
    <div className='tab'>
     
       <img className='notes_image' src={notesImage} alt="notes" />
      
      <ul>
       <li><NavLink to="/">Home</NavLink></li>
    <li><NavLink to="/notes">Notes</NavLink></li>
    <li><NavLink to="/add">Add Notes</NavLink></li>
    <li><NavLink to="/favorite">Favourite</NavLink></li>
    <li><NavLink to="/about">About</NavLink></li>
  </ul>
  </div>
    </div>
  )
}

export default Navbar