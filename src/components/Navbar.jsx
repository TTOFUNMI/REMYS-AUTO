import "./styles/Navbar.css"
import { useTheme } from "../context/ThemeContext"
import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react"
import { useLocation } from "react-router"
import {
  CarFront,
  Info,
  Phone,
  Heart,
  Sun,
  Moon
} from "lucide-react";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme()

  const location = useLocation();

  return (
    <>
      <nav className="navBox">
        <Link className="siteName" to="/">
          <img
            src="/image/Glossy Remy Autos Chrome Logo.png"
            alt="Remys Autos"
            className="navLogo"
          />
        </Link>

        <nav className="desktopNav" aria-label="Desktop navigation">
          <ul className="navName">
            <li><Link to="/vehicles"><CarFront size={17} />Vehicles</Link></li>
            <li><a href="/#about"><Info size={17} />About</a></li>
            <li><a href="/#contact"><Phone size={17} />Contact</a></li>
            <li><NavLink to="/favourites"><Heart size={17} />Favourites</NavLink></li>
          </ul>
        </nav>

        <div className="navActions">
          <button
            className="themeToggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <a href="/#contact" className="navContact">
            Contact Us
          </a>
        </div>
      </nav>

      <nav className="mobileNav" aria-label="Main navigation">
        <ul className="navName">
          <li>
            <Link to="/vehicles">
              <CarFront size={17} />
              Vehicles
            </Link>
          </li>

          <li>
            <a href="/#about">
              <Info size={17} />
              About
            </a>
          </li>

          <li>
            <a href="/#contact">
              <Phone size={17} />
              Contact
            </a>
          </li>

          <li>
            <NavLink to="/favourites">
              <Heart size={17} />
              <span className="favouritesText">Favourites</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  )
}

export default Navbar
