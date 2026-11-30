
import "./styles/Navbar.css"
import { useTheme } from "../context/ThemeContext"

const Navbar = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <nav className="navBox">
      <a className="siteName" href="/">RemyAutos</a>

      <ul className="navName">
        <li><a href="#vehicles">The Cars</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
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
