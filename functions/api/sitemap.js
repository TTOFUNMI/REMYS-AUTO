
export async function onRequestGet({ request, env }) {
    const supabaseUrl = env.VITE_SUPABASE_URL;
    const supabaseKey = env.VITE_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
        return new Response("Missing Supabase environment variables", {
            status: 500
        });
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

        // Automatically use the current website's domain
        const baseUrl = new URL(request.url).origin;

        const vehicleUrls = vehicles
            .filter((vehicle) => vehicle.id)
            .map((vehicle) => `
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

        return new Response(sitemap, {
            status: 200,
            headers: {
                "Content-Type": "application/xml; charset=utf-8",
                "Cache-Control": "public, max-age=3600",
            }
        });

    } catch (error) {
        console.error("Sitemap error:", error);

        return new Response(`Sitemap error: ${error.message}`, {
            status: 500
        });
    }
}
