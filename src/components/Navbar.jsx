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
  const [favouritesCount, setFavouritesCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);


  const location = useLocation();

  useEffect(() => {
    const storedFavourites =
      JSON.parse(localStorage.getItem("favourites")) || [];

    setFavouritesCount(storedFavourites.length);
  }, [location.pathname]);

  useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 40);
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  return (
    <nav className={`navBox ${scrolled ? "scrolled" : ""}`}>
      <Link className="siteName" to="/">
        <span className="desktopBrand">Remys Autos</span>
        <span className="mobileBrand">REMYS</span>
      </Link>

      <ul className="navName">
        <li>
          <NavLink to="/vehicles">
            <CarFront size={17} />
            Our Vehicles
          </NavLink>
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
            Favourites <span>{favouritesCount}</span>
          </NavLink>
        </li>
      </ul>

      <button
        className="themeToggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        {theme === "dark" ? (
          <Sun size={19} />
        ) : (
          <Moon size={19} />
        )}
      </button>
    </nav>
  )
}

export default Navbar
