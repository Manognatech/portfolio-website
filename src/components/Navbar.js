import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img
          src="https://sdmntprcentralus.oaiusercontent.com/files/00000000-09f0-61f5-8360-e01385dbd88e/raw?se=2025-09-06T14%3A57%3A42Z&sp=r&sv=2024-08-04&sr=b&scid=5f9f25ed-db89-5e51-82ca-2ebde30272ab&skoid=03727f49-62d3-42ac-8350-1c0e6559d238&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-06T01%3A10%3A34Z&ske=2025-09-07T01%3A10%3A34Z&sks=b&skv=2024-08-04&sig=QEJYt%2Bwr3CBfCt%2BGpgX6eJCLzDrQamEhwvtvS0S0b60%3D"
          alt="MyPortfolio"
          style={{height: "80px", width: "80px"}}
        />
      </div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#achievements">Achievements</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
