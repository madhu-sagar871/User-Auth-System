import React from 'react';
import "./Navbar.css";
import { NavLink } from 'react-router-dom';
import notesImage from "../assets/notes_image.jpg";

const Navbar = ({ setShowLogin }) => {
  return (
    <div className="navbar">

    <div className='tab'>
       <img className='notes_image' src={notesImage} alt="notes" />
       <div className='NoteSphere'>
        <h2 >NoteSphere </h2>
       </div>
      <ul>
       <li><NavLink to="/">Home</NavLink></li>
    <li><NavLink to="/notes">Notes</NavLink></li>
    <li><NavLink to="/add">Add Notes</NavLink></li>
    <li><NavLink to="/favorite">Favourite</NavLink></li>
    <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="#" onClick={(e) => {
      e.preventDefault();
      setShowLogin(true);
    }}> Login ➜</NavLink></li>
  </ul>
  </div>
    </div>
  )
}

export default Navbar