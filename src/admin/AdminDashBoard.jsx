import "./AdminDashBoard.css"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../supabase"

const AdminDashboard = () => {
    const [checkingAuth, setCheckingAuth] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        const checkUser = async () => {
            const { data } = await supabase.auth.getSession()

            if (!data.session) {
                navigate("/admin/login")
            }

            setCheckingAuth(false)
        }

        checkUser()
    }, [navigate])

    if (checkingAuth) {
        return <p>Checking authentication...</p>
    }

    return (
        <div className="adminDashboard">
            <main className="adminMain">
                <h1>Dashboard Overview</h1>
                <p>Welcome back, Admin.</p>

                <div className="adminStats">
                    <div className="adminStatCard">
                        <p>Total Vehicles</p>
                        <h2>0</h2>
                    </div>

                    <div className="adminStatCard">
                        <p>Available</p>
                        <h2>0</h2>
                    </div>

                    <div className="adminStatCard">
                        <p>Reserved</p>
                        <h2>0</h2>
                    </div>

                    <div className="adminStatCard">
                        <p>Sold</p>
                        <h2>0</h2>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default AdminDashboard