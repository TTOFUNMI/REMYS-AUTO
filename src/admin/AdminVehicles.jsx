import { useState, useEffect, useRef } from "react"
import { supabase } from "../supabase"
import "./AdminVehicles.css"

const initialFormData = {
  name: "",
  slug: "",
  stock_number: "",
  year: "",
  manufacture_year: "",
  price: "",
  condition: "",
  mileage: "",
  transmission: "",
  fuel_type: "",
  engine: "",
  body_type: "",
  exterior_color: "",
  interior_color: "",
  drivetrain: "",
  location: "",
  availability: "Available",
  negotiable: false,
  is_featured: false,
  description: "",
  features: ""
}


const AdminVehicles = () => {
  const [showForm, setShowForm] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState(null)
  const [selectedImages, setSelectedImages] = useState([])
  const [imagePreviews, setImagePreviews] = useState([])
  const fileInputRef = useRef(null)
  const [vehicles, setVehicles] = useState([])
  const [loadingVehicles, setLoadingVehicles] = useState(true)
  const [savingVehicle, setSavingVehicle] = useState(false)

  const fetchVehicles = async () => {
    setLoadingVehicles(true)

    const { data, error } = await supabase
      .from("Vehicles")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching vehicles:", error)
    } else {
      setVehicles(data)
    }

    setLoadingVehicles(false)
  }

  useEffect(() => {
    fetchVehicles()
  }, [])

  useEffect(() => {
    const previews = selectedImages.map((image) =>
      URL.createObjectURL(image)
    )

    setImagePreviews(previews)

    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [selectedImages])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }))
  }

  const handleEdit = (vehicle) => {
    setEditingVehicle(vehicle)

    setFormData({
      ...initialFormData,
      ...vehicle,
      year: vehicle.year ? String(vehicle.year) : "",
      manufacture_year: vehicle.manufacture_year
        ? String(vehicle.manufacture_year)
        : "",
      price: vehicle.price ? String(vehicle.price) : "",
      mileage: vehicle.mileage ? String(vehicle.mileage) : "",
      features: (vehicle.features || []).join(", ")
    })

    setSelectedImages([])
    setShowForm(true)
  }

  const [formData, setFormData] = useState(initialFormData)

  const handleImageUpload = async () => {
    const imageUrls = []

    for (const image of selectedImages) {
      const filePath = `${crypto.randomUUID()}-${image.name.replace(/\s+/g, "-")}`

      const { error } = await supabase.storage
        .from("vehicle-images")
        .upload(filePath, image)

      if (error) {
        throw error
      }

      const { data } = supabase.storage
        .from("vehicle-images")
        .getPublicUrl(filePath)

      imageUrls.push(data.publicUrl)
    }

    return imageUrls
  }

  const removeSelectedImage = (indexToRemove) => {
    const updatedImages = selectedImages.filter(
      (_, index) => index !== indexToRemove
    )

    setSelectedImages(updatedImages)

    const dataTransfer = new DataTransfer()

    updatedImages.forEach((image) => {
      dataTransfer.items.add(image)
    })

    if (fileInputRef.current) {
      fileInputRef.current.files = dataTransfer.files
    }
  }


  const handleSubmit = async (e) => {
    e.preventDefault()
    setSavingVehicle(true)

    const slug = formData.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
    let imageUrls = []

    try {
      if (selectedImages.length > 0) {
        imageUrls = await handleImageUpload()
      }
    } catch (error) {
      console.error("Image upload failed:", error)
      alert("Image upload failed. Please try again.")
      setSavingVehicle(false)
      return
    }

    const vehicleData = {
      ...formData,
      slug,
      year: formData.year ? Number(formData.year) : null,
      manufacture_year: formData.manufacture_year
        ? Number(formData.manufacture_year)
        : null,
      price: Number(formData.price),
      mileage: formData.mileage ? Number(formData.mileage) : null,
      features: formData.features
        .split(",")
        .map((feature) => feature.trim())
        .filter(Boolean),
    }

    const images = [
      ...(editingVehicle?.images || []),
      ...imageUrls
    ]

    const { error } = editingVehicle
      ? await supabase
        .from("Vehicles")
        .update({ ...vehicleData, images })
        .eq("id", editingVehicle.id)
      : await supabase
        .from("Vehicles")
        .insert([{ ...vehicleData, images }])

    if (error) {
      console.error(error)
      alert(error.message)
      setSavingVehicle(false)
      return
    }

    alert(editingVehicle ? "Vehicle updated successfully!" : "Vehicle added successfully!")
    await fetchVehicles()
    setShowForm(false)
    setSelectedImages([])
    setSavingVehicle(false)
    setFormData(initialFormData)
    setEditingVehicle(null)
  }

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this vehicle?"
  )

  if (!confirmDelete) return

  const { error } = await supabase
    .from("Vehicles")
    .delete()
    .eq("id", id)

  if (error) {
    alert(error.message)
    return
  }

  alert("Vehicle deleted successfully!")
  await fetchVehicles()
}

  return (
    <div className="adminVehicles">
      <div className="adminVehiclesHeader">
        <div>
          <h1>Vehicle Management</h1>
          <p>Manage your vehicle listings</p>
        </div>
        <button onClick={() => setShowForm(true)}>
          Add New Vehicle
        </button>
      </div>
      {showForm && (
        <div className="vehicleFormOverlay">
          <div className="vehicleFormContainer">
            <h2>{editingVehicle ? "Edit Vehicle" : "Add New Vehicle"}</h2>
            <form onSubmit={handleSubmit}>
              <input
                required
                type="text"
                name="name"
                placeholder="Vehicle Name"
                value={formData.name}
                onChange={handleChange}
                onBlur={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    slug: e.target.value
                      .toLowerCase()
                      .trim()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, "")
                  }))
                }}
              />

              <input
                required
                type="text"
                name="stock_number"
                placeholder="Stock Number (e.g. RA012)"
                value={formData.stock_number}
                onChange={handleChange}
                pattern="RA[0-9]{3}"
                title="Use the format RA001, RA002, etc."
              />

              <input
                required={false}
                type="number"
                name="year"
                placeholder="Model Year (verified)"
                value={formData.year}
                onChange={handleChange}
              />

              <input
                required={false}
                type="number"
                name="manufacture_year"
                placeholder="Manufacturing Year (Plate)"
                value={formData.manufacture_year}
                onChange={handleChange}
              />

              <input
                type="number"
                name="price"
                placeholder="Price (e.g. 420000000)"
                value={formData.price}
                onChange={handleChange}
              />

              <select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
              >
                <option value="">Select Condition</option>
                <option value="Brand New">Brand New</option>
                <option value="Foreign Used">Foreign Used</option>
                <option value="Nigerian Used">Nigerian Used</option>
              </select>

              <input
                type="number"
                name="mileage"
                placeholder="Mileage (km)"
                value={formData.mileage}
                onChange={handleChange}
              />

              <select
                name="transmission"
                value={formData.transmission}
                onChange={handleChange}
              >
                <option value="">Select Transmission</option>
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
                <option value="CVT">CVT</option>
                <option value="DCT">DCT</option>
              </select>

              <input
                type="text"
                name="fuel_type"
                placeholder="Fuel Type (Petrol, Diesel, Hybrid)"
                value={formData.fuel_type}
                onChange={handleChange}
              />

              <input
                type="text"
                name="engine"
                placeholder="Engine (e.g. 3.5L V6)"
                value={formData.engine}
                onChange={handleChange}
              />

              <select
                name="body_type"
                value={formData.body_type}
                onChange={handleChange}
              >
                <option value="">Select Body Type</option>
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="Coupe">Coupe</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Pickup">Pickup</option>
                <option value="Convertible">Convertible</option>
                <option value="Wagon">Wagon</option>
              </select>

              <input
                type="text"
                name="exterior_color"
                placeholder="Exterior Colour"
                value={formData.exterior_color}
                onChange={handleChange}
              />

              <input
                type="text"
                name="interior_color"
                placeholder="Interior Colour"
                value={formData.interior_color}
                onChange={handleChange}
              />

              <select
                name="drivetrain"
                value={formData.drivetrain}
                onChange={handleChange}
              >
                <option value="">Select Drivetrain</option>
                <option value="FWD">Front Wheel Drive (FWD)</option>
                <option value="RWD">Rear Wheel Drive (RWD)</option>
                <option value="AWD">All Wheel Drive (AWD)</option>
                <option value="4WD">Four Wheel Drive (4WD)</option>
              </select>

              <input
                type="text"
                name="location"
                placeholder="Vehicle Location"
                value={formData.location}
                onChange={handleChange}
              />

              <select
                name="availability"
                value={formData.availability}
                onChange={handleChange}
              >
                <option value="Available">Available</option>
                <option value="Reserved">Reserved</option>
                <option value="Sold">Sold</option>
              </select>

              <label className="adminCheckbox">
                <input
                  type="checkbox"
                  name="negotiable"
                  checked={formData.negotiable}
                  onChange={handleChange}
                />
                Price is negotiable
              </label>

              <label className="adminCheckbox featuredCheckbox">
                <input
                  type="checkbox"
                  name="is_featured"
                  checked={formData.is_featured}
                  onChange={handleChange}
                />
                Feature this vehicle on homepage
              </label>

              <textarea
                name="description"
                placeholder="Vehicle Description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
              />

              <textarea
                name="features"
                placeholder="Vehicle Features (separate each feature with a comma)"
                value={formData.features}
                onChange={handleChange}
                rows="4"
              />

              <input
                ref={fileInputRef}
                className="vehicleFileInput"
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setSelectedImages(Array.from(e.target.files))}
              />
              {imagePreviews.length > 0 && (
                <div className="vehicleImagePreviews">
                  {imagePreviews.map((preview, index) => (
                    <div className="vehiclePreviewItem" key={preview}>
                      <img src={preview} alt={`Selected vehicle ${index + 1}`} />

                      <button
                        type="button"
                        className="removePreviewBtn"
                        onClick={() => removeSelectedImage(index)}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <button
                className="updateVehicleBtn"
                type="submit"
                disabled={savingVehicle}
              >
                {savingVehicle
                  ? "Saving Vehicle..."
                  : editingVehicle
                    ? "Update Vehicle"
                    : "Save Vehicle"}
              </button>
            </form>

            <button
              className="closeVehicleFormBtn"
              onClick={() => {
                setShowForm(false)
                setFormData(initialFormData)
                setSelectedImages([])
                setEditingVehicle(null)
              }}>
              Close
            </button>
          </div>
        </div>
      )}
      <div className="adminVehicleListings">
        {loadingVehicles ? (
          <p>Loading vehicles...</p>
        ) : vehicles.length === 0 ? (
          <p>No vehicles added yet.</p>
        ) : (
          vehicles.map((vehicle) => (
            <div className="adminVehicleCard" key={vehicle.id}>
              <img
                src={vehicle.images?.[0]}
                alt={vehicle.name}
              />

              <div>
                <h3>{vehicle.name}</h3>
                <p>{vehicle.stock_number}</p>
                <p>₦{Number(vehicle.price).toLocaleString()}</p>
                <span>{vehicle.availability}</span>
                <button
                  className="editVehicleBtn"
                  onClick={() => handleEdit(vehicle)}
                >
                  Edit Vehicle
                </button>
                <button
  className="deleteVehicleBtn"
  onClick={() => handleDelete(vehicle.id)}
>
  Delete Vehicle
</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default AdminVehicles