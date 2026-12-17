import "./AdminDashBoard.css"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../supabase"

const AdminDashboard = () => {
    const [checkingAuth, setCheckingAuth] = useState(true)
    const [stats, setStats] = useState({
        total: 0,
        available: 0,
        reserved: 0,
        sold: 0
    })
    const [recentVehicles, setRecentVehicles] = useState([])
    const [recentEnquiries, setRecentEnquiries] = useState([])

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

    useEffect(() => {
        const fetchStats = async () => {
            const { count: total, error: totalError } = await supabase
                .from("Vehicles")
                .select("*", { count: "exact", head: true })

            const { count: available, error: availableError } = await supabase
                .from("Vehicles")
                .select("*", { count: "exact", head: true })
                .eq("availability", "Available")

            const { count: reserved, error: reservedError } = await supabase
                .from("Vehicles")
                .select("*", { count: "exact", head: true })
                .eq("availability", "Reserved")

            const { count: sold, error: soldError } = await supabase
                .from("Vehicles")
                .select("*", { count: "exact", head: true })
                .eq("availability", "Sold")

            console.log("Dashboard errors:", {
                totalError,
                availableError,
                reservedError,
                soldError
            })



            if (totalError || availableError || reservedError || soldError) {
                console.error("Error fetching dashboard statistics:", {
                    totalError,
                    availableError,
                    reservedError,
                    soldError
                })
                return
            }

            setStats({
                total: total ?? 0,
                available: available ?? 0,
                reserved: reserved ?? 0,
                sold: sold ?? 0
            })
        }

        fetchStats()
    }, [])

    useEffect(() => {
        const fetchRecentVehicles = async () => {
            const { data, error } = await supabase
                .from("Vehicles")
                .select("id, name, year, price, availability, created_at")
                .order("created_at", { ascending: false })
                .limit(5)

            if (error) {
                console.error("Error fetching recent vehicles:", error)
                return
            }

            setRecentVehicles(data || [])
        }

        fetchRecentVehicles()
    }, [])

    useEffect(() => {
        const fetchRecentEnquiries = async () => {
            const { data, error } = await supabase
                .from("Enquiries")
                .select("id, customer_name, phone, email, vehicle_name, status, created_at")
                .order("created_at", { ascending: false })
                .limit(5)

            if (error) {
                console.error("Error fetching recent enquiries:", error)
                return
            }

            setRecentEnquiries(data || [])
        }

        fetchRecentEnquiries()
    }, [])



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
                        <h2>{stats.total}</h2>
                    </div>

                    <div className="adminStatCard">
                        <p>Available</p>
                        <h2>{stats.available}</h2>
                    </div>

                    <div className="adminStatCard">
                        <p>Reserved</p>
                        <h2>{stats.reserved}</h2>
                    </div>

                    <div className="adminStatCard">
                        <p>Sold</p>
                        <h2>{stats.sold}</h2>
                    </div>

                    <section className="recentVehicles">
                        <div className="sectionHeader">
                            <h2>Recent Vehicles</h2>
                            <button onClick={() => navigate("/admin/vehicles")}>
                                View All
                            </button>
                        </div>

                        <div className="recentVehiclesList">
                            {recentVehicles.length === 0 ? (
                                <p>No vehicles added yet.</p>
                            ) : (
                                recentVehicles.map((vehicle) => (
                                    <div className="recentVehicleItem" key={vehicle.id}>
                                        <div>
                                            <h3>{vehicle.name} ({vehicle.year})</h3>
                                            <p>{vehicle.price}</p>
                                        </div>

                                        <span className={`vehicleStatus ${vehicle.availability?.toLowerCase()}`}>
                                            {vehicle.availability}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>
                </div>
                <section className="recentEnquiries">
                    <div className="sectionHeader">
                        <h2>Recent Enquiries</h2>

                        <button onClick={() => navigate("/admin/enquiries")}>
                            View All
                        </button>
                    </div>

                    <div className="recentEnquiriesList">
                        {recentEnquiries.length === 0 ? (
                            <p>No enquiries yet.</p>
                        ) : (
                            recentEnquiries.map((enquiry) => (
                                <div className="recentEnquiryItem" key={enquiry.id}>
                                    <div>
                                        <h3>{enquiry.customer_name}</h3>
                                        <p>{enquiry.vehicle_name || "Vehicle not specified"}</p>
                                        <p>{enquiry.phone}</p>
                                    </div>

                                    <span className={`enquiryStatus ${enquiry.status?.toLowerCase()}`}>
                                        {enquiry.status}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </section>
                <section className="quickActions">
                    <div className="sectionHeader">
                        <h2>Quick Actions</h2>
                        <p>Manage your dealership efficiently.</p>
                    </div>

                    <div className="quickActionsGrid">
                        <button onClick={() => navigate("/admin/vehicles")}>
                            <span>＋</span>
                            <h3>Add / Manage Vehicles</h3>
                            <p>Update your vehicle inventory.</p>
                        </button>

                        <button onClick={() => navigate("/admin/enquiries")}>
                            <span>✉</span>
                            <h3>Manage Enquiries</h3>
                            <p>Respond to potential buyers.</p>
                        </button>

                        <button onClick={() => navigate("/admin/settings")}>
                            <span>⚙</span>
                            <h3>Website Settings</h3>
                            <p>Update your business information.</p>
                        </button>
                    </div>
                </section>
            </main>
        </div>
    )
}

export default AdminDashboard