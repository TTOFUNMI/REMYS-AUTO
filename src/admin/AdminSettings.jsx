import "./AdminSettings.css"
import { useState, useEffect } from "react"
import { supabase } from "../supabase"


const AdminSettings = () => {
    const [settings, setSettings] = useState({
        business_name: "",
        phone: "",
        email: "",
        location: "",
        whatsapp_number: "",
        instagram_url: "",
        facebook_url: "",
        seo_title: "",
        seo_description: "",
        tiktok_url: "",
    })

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState({
        text: "",
        type: ""
    })

    useEffect(() => {
        const fetchSettings = async () => {
            const { data, error } = await supabase
                .from("site_settings")
                .select("*")
                .eq("id", 1)
                .maybeSingle()

            if (error) {
                console.error("Error fetching settings:", error)
            } else if (data) {
                setSettings(data)
            }

            setLoading(false)
        }

        fetchSettings()
    }, [])

    const handleChange = (e) => {
        setMessage({ text: "", type: "" })
        const { name, value } = e.target

        setSettings((previous) => ({
            ...previous,
            [name]: value
        }))
    }

    const handleSave = async () => {
        setSaving(true)

        const { error } = await supabase
            .from("site_settings")
            .upsert({
                id: 1,
                ...settings,
                updated_at: new Date().toISOString()
            })

        if (error) {
            console.error("Error saving settings:", error)

            setMessage({
                text: "Unable to save settings. Please try again.",
                type: "error"
            })
        } else {
            setMessage({
                text: "Settings saved successfully!",
                type: "success"
            })
        }

        setSaving(false)
    }

    return (
        <div className="adminSettings">

            <div className="adminPageHeading">
                <p>CONFIGURATION</p>
                <h1>Website Settings</h1>
                <span>Manage your business information and website preferences.</span>
            </div>

            {message.text && (
                <div className={`settingsMessage ${message.type}`}>
                    {message.text}
                </div>
            )}

            {loading ? (
                <p>Loading settings...</p>
            ) : (
                <>
                    <div className="settingsForm">

                        <section className="settingsCard">
                            <h3>Business Profile</h3>
                            <p>Manage your business information.</p>

                            <label>Business Name</label>
                            <input
                                name="business_name"
                                value={settings.business_name}
                                onChange={handleChange}
                            />

                            <label>Phone Number</label>
                            <input
                                name="phone"
                                value={settings.phone}
                                onChange={handleChange}
                            />

                            <label>Email Address</label>
                            <input
                                name="email"
                                value={settings.email}
                                onChange={handleChange}
                            />

                            <label>Business Location</label>
                            <input
                                name="location"
                                value={settings.location}
                                onChange={handleChange}
                            />
                        </section>

                        <section className="settingsCard">
                            <h3>WhatsApp & Contact</h3>
                            <p>Control where customer enquiries are sent.</p>

                            <label>WhatsApp Number</label>
                            <input
                                name="whatsapp_number"
                                value={settings.whatsapp_number}
                                onChange={handleChange}
                                placeholder="234..."
                            />
                        </section>

                        <section className="settingsCard">
                            <h3>Social Media</h3>
                            <p>Manage your social media links.</p>

                            <label>Instagram URL</label>
                            <input
                                name="instagram_url"
                                value={settings.instagram_url}
                                onChange={handleChange}
                            />

                            <label>Facebook URL</label>
                            <input
                                name="facebook_url"
                                value={settings.facebook_url}
                                onChange={handleChange}
                            />

                            <label>TikTok URL</label>
                            <input
                                name="tiktok_url"
                                value={settings.tiktok_url}
                                onChange={handleChange}
                                placeholder="https://www.tiktok.com/@yourusername"
                            />
                        </section>

                        <section className="settingsCard">
                            <h3>Website SEO</h3>
                            <p>Manage your default search engine information.</p>

                            <label>Website Title</label>
                            <input
                                name="seo_title"
                                value={settings.seo_title}
                                onChange={handleChange}
                            />

                            <label>Meta Description</label>
                            <textarea
                                name="seo_description"
                                value={settings.seo_description}
                                onChange={handleChange}
                                rows="4"
                            />
                        </section>

                    </div>

                    <button
                        className="saveSettingsButton"
                        onClick={handleSave}
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Save Settings"}
                    </button>
                </>
            )}

        </div>
    )
}

export default AdminSettings