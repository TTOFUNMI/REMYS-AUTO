import { useState } from "react"
import { supabase } from "../supabase"
import "./AdminLogin.css"
import { useNavigate } from "react-router-dom"

const AdminLogin = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()

        setLoading(true)
        setError("")

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        })

        if (error) {
            setError(error.message)
        } else {
            navigate("/admin/dashboard")
        }

        setLoading(false)
    }

    return (
        <div className="adminLoginPage">
            <div className="adminLoginContainer">
                <h1>Remy Autos</h1>
                <p>Admin Dashboard</p>

                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    {error && <p className="adminLoginError">{error}</p>}
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default AdminLogin