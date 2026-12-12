import { useState, useEffect } from "react"
import { supabase } from "../supabase"
import "./AdminEnquiries.css"

const formatWhatsAppNumber = (phone) => {
    const digits = phone.replace(/\D/g, "")

    if (digits.startsWith("0")) {
        return `234${digits.slice(1)}`
    }

    return digits
}

const AdminEnquiries = () => {
    const [enquiries, setEnquiries] = useState([])
    const [loading, setLoading] = useState(true)
    const [activeFilter, setActiveFilter] = useState("All")
    const [searchTerm, setSearchTerm] = useState("")

    const fetchEnquiries = async () => {
        const { data, error } = await supabase
            .from("Enquiries")
            .select("*")
            .order("created_at", { ascending: false })

        if (error) {
            console.error("Error fetching enquiries:", error)
            setLoading(false)
            return
        }

        setEnquiries(data)
        setLoading(false)
    }

    const updateStatus = async (id, newStatus) => {
        const { error } = await supabase
            .from("Enquiries")
            .update({ status: newStatus })
            .eq("id", id)

        if (error) {
            console.error("Error updating status:", error)
            return
        }

        fetchEnquiries()
    }

    const deleteEnquiry = async (id) => {
        const confirmed = window.confirm("Are you sure you want to delete this enquiry?")

        if (!confirmed) return

        const { error } = await supabase
            .from("Enquiries")
            .delete()
            .eq("id", id)

        if (error) {
            console.error("Error deleting enquiry:", error)
            return
        }

        fetchEnquiries()
    }

    const filteredEnquiries = enquiries.filter((enquiry) => {
        const matchesStatus =
            activeFilter === "All" || enquiry.status === activeFilter

        const matchesSearch =
            enquiry.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            enquiry.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            enquiry.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            enquiry.vehicle_name?.toLowerCase().includes(searchTerm.toLowerCase())

        return matchesStatus && matchesSearch
    })

    useEffect(() => {
        fetchEnquiries()
    }, [])

    if (loading) {
        return <p>Loading enquiries...</p>
    }

    return (
        <div className="adminEnquiries">
            <div className="adminEnquiriesHeader">
                <h1>Customer Enquiries</h1>
                <p>Manage enquiries from potential buyers.</p>
                <div className="enquiryCount">
                    {filteredEnquiries.length} Total Enquiries
                </div>
                <div className="enquirySearch">
                    <input
                        type="text"
                        placeholder="Search by name, phone, email or vehicle..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="enquiryFilters">
                    {["All", "New", "Contacted", "Interested", "Completed", "Closed"].map((filter) => (
                        <button
                            key={filter}
                            className={activeFilter === filter ? "active" : ""}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {enquiries.length === 0 ? (
                <p className="noEnquiries">
                    {filteredEnquiries.length === 0
                        ? activeFilter === "All"
                            ? "No enquiries yet."
                            : `No ${activeFilter.toLowerCase()} enquiries found.`
                        : ""}
                </p>
            ) : (
                <div className="enquiriesList">
                    {filteredEnquiries.map((enquiry) => (
                        <div className="enquiryCard" key={enquiry.id}>
                            <h3>{enquiry.customer_name}</h3>
                            <p>Phone: {enquiry.phone}</p>
                            <p>Email: {enquiry.email || "Not provided"}</p>
                            <p>Vehicle: {enquiry.vehicle_name || "Not specified"}</p>
                            <p>Message: {enquiry.message || "No message"}</p>
                            <span className={`statusBadge status-${enquiry.status.toLowerCase()}`}>
                                {enquiry.status}
                            </span>
                            <div className="enquiryActions">
                                <div>
                                    <label>Status: </label>

                                    <select
                                        value={enquiry.status}
                                        onChange={(e) => updateStatus(enquiry.id, e.target.value)}
                                    >
                                        <option value="New">New</option>
                                        <option value="Contacted">Contacted</option>
                                        <option value="Interested">Interested</option>
                                        <option value="Completed">Completed</option>
                                        <option value="Closed">Closed</option>
                                    </select>
                                </div>
                                <button className="deleteEnquiryBtn" onClick={() => deleteEnquiry(enquiry.id)}>
                                    Delete Enquiry
                                </button>
                            </div>
                            <div className="enquiryContactActions">
                                <a
                                    href={`https://wa.me/${formatWhatsAppNumber(enquiry.phone)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="whatsappBtn"
                                >
                                    WhatsApp
                                </a>

                                <a
                                    href={`tel:${enquiry.phone}`}
                                    className="callBtn"
                                >
                                    Call
                                </a>

                                {enquiry.email && (
                                    <a
                                        href={`mailto:${enquiry.email}`}
                                        className="emailBtn"
                                    >
                                        Email
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default AdminEnquiries