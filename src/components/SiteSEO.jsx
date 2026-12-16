import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { supabase } from "../supabase"

const SiteSEO = () => {
  const { pathname } = useLocation()
  const [seoSettings, setSeoSettings] = useState({
  seo_title: "",
  seo_description: ""
})

  useEffect(() => {
    const fetchSEOSettings = async () => {
  const { data, error } = await supabase
    .from("site_settings")
    .select("seo_title, seo_description")
    .eq("id", 1)
    .maybeSingle()

  if (error) {
    console.error("Error fetching SEO settings:", error)
    return
  }

  if (data) {
    setSeoSettings(data)
  }
}

fetchSEOSettings()
  }, [pathname])

  useEffect(() => {
  // Only apply these settings to the homepage
  if (pathname !== "/") return

  if (seoSettings.seo_title) {
    document.title = seoSettings.seo_title
  }

  if (seoSettings.seo_description) {
    let description = document.querySelector(
      'meta[name="description"]'
    )

    if (!description) {
      description = document.createElement("meta")
      description.setAttribute("name", "description")
      document.head.appendChild(description)
    }

    description.setAttribute(
      "content",
      seoSettings.seo_description
    )
  }
}, [seoSettings, pathname])

  return null
}

export default SiteSEO