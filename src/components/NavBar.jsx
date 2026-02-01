import React from 'react'
import "./nav.css";

const NavBar = () => {

5
  return (
 <nav className="navbar">
        <h2 className="logo">FakeSite</h2>
        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
    </nav>
  );
};

export default NavBar;
