import "./styles/Navbar.css"
import { useTheme } from "../context/ThemeContext"
import { Link } from "react-router-dom";
import { useState, useEffect } from "react"
import { useLocation } from "react-router"

const Navbar = () => {
  const { theme, toggleTheme } = useTheme()
  const [favouritesCount, setFavouritesCount] = useState(0);


  const location = useLocation();

  useEffect(() => {
    const storedFavourites =
      JSON.parse(localStorage.getItem("favourites")) || [];

    setFavouritesCount(storedFavourites.length);
  }, [location.pathname]);


  return (
    <nav className="navBox">
      <a className="siteName" href="/">RemyAutos</a>

      <ul className="navName">
        <li><a href="/vehicles">Our Vehicles</a></li>
        <li><a href="/#about">About</a></li>
        <li><a href="/#contact">Contact</a></li>
        <li>
          <Link to="/favourites">
            ♡ Favourites <span>{favouritesCount}</span>
          </Link>    
        </li>
      </ul>

      <button
        className="themeToggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        {theme === "dark" ? "☀" : "☾"}
      </button>
    </nav>
  )
}

export default Navbar
