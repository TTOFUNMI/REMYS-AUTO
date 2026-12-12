
export default async function handler(req, res) {
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).send("Missing Supabase environment variables");
  }

  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/Vehicles?select=id&availability=eq.Available`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
        signal: AbortSignal.timeout(10000),
      }
    );

    if (!response.ok) {
      const errorDetails = await response.text();
      throw new Error(errorDetails);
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
      <url><loc>${baseUrl}/</loc></url>
      <url><loc>${baseUrl}/vehicles</loc></url>
      ${vehicleUrls}
    </urlset>`;

    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=3600");
    return res.status(200).send(sitemap);

  } catch (error) {
    console.error("Sitemap error:", error);
    return res.status(500).send(`Sitemap error: ${error.message}`);
  }
}
