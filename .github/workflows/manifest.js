export default {
  async fetch(request) {
    const q = new URL(request.url).searchParams;
    const name = (q.get("name") || "Buildora").slice(0, 80);
    const color = /^#[0-9a-f]{6}$/i.test(q.get("color")) ? q.get("color") : "#7c3aed";
    const shop = /^[a-z0-9-]{3,32}$/.test(q.get("shop")) ? q.get("shop") : "";
    const start = shop ? `/?shop=${shop}` : "/";
    const icon = (size) => ({ src: `/api/icon?size=${size}&color=${encodeURIComponent(color)}`, sizes: `${size}x${size}`, type: "image/png", purpose: "any" });
    return new Response(JSON.stringify({
      id: start, start_url: start, scope: "/", name, short_name: name.slice(0, 12), display: "standalone",
      theme_color: color, background_color: "#ffffff", icons: [icon(192), icon(512)],
    }), { headers: { "content-type": "application/manifest+json" } });
  },
};
