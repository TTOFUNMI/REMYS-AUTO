export default async function handler(req, res) {
  try {
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

    const response = await fetch(
      `${supabaseUrl}/rest/v1/Vehicles?select=id&availability=eq.Available`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Could not fetch vehicles");
    }

    const vehicles = await response.json();

    const baseUrl = "https://remys-auto.vercel.app";

    const vehicleUrls = vehicles.map((vehicle) => `
      <url>
        <loc>${baseUrl}/vehicle/${vehicle.id}</loc>
      </url>
    `).join("");

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url>
        <loc>${baseUrl}/</loc>
      </url>
      <url>
        <loc>${baseUrl}/vehicles</loc>
      </url>
      ${vehicleUrls}
    </urlset>`;

    res.setHeader("Content-Type", "application/xml");
    res.status(200).send(sitemap);

  } catch (error) {
    console.error(error);
    res.status(500).send("Sitemap generation failed");
  }
}
