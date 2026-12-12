import { Outlet, NavLink } from "react-router-dom"
import { useTheme } from "../context/ThemeContext"
import { useState } from "react"
import "./AdminLayout.css"

const AdminLayout = () => {
    const { theme, toggleTheme } = useTheme()
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className="adminLayout">
            {menuOpen && (
                <div
                    className="adminOverlay"
                    onClick={() => setMenuOpen(false)}
                />
            )}
            <aside className={`adminSidebar ${menuOpen ? "showSidebar" : ""}`}>
                <h2>REMY AUTOS</h2>

                <nav>
                    <NavLink to="/admin/dashboard" onClick={() => setMenuOpen(false)}>Overview</NavLink>
                    <NavLink to="/admin/vehicles" onClick={() => setMenuOpen(false)}>Vehicles</NavLink>
                    <NavLink to="/admin/enquiries" onClick={() => setMenuOpen(false)}>Enquiries</NavLink>
                    <NavLink to="/admin/settings" onClick={() => setMenuOpen(false)}>Settings</NavLink>
                </nav>
            </aside>

            <div className="adminContent">
                <header className="adminTopbar">
                    <button
                        className="adminMenuToggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        ☰
                    </button>

                    <h3>Administration</h3>

                    <button onClick={toggleTheme}>
                        {theme === "dark" ? "Light Mode" : "Dark Mode"}
                    </button>
                </header>

                <main className="adminPageContent">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default AdminLayout