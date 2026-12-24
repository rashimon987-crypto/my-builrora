import zlib from "node:zlib";

// Draws a white shopping bag on the shop's colour as a PNG, with no extra packages.
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(zlib.crc32(body), body.length + 4);
  return out;
};

export default {
  async fetch(request) {
    const q = new URL(request.url).searchParams;
    const size = q.get("size") === "512" ? 512 : 192;
    const hex = /^#[0-9a-f]{6}$/i.test(q.get("color")) ? q.get("color").slice(1) : "7c3aed";
    const bg = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const raw = Buffer.alloc(size * (size * 3 + 1));
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const bag = u > 0.27 && u < 0.73 && v > 0.4 && v < 0.77;
      const d = Math.hypot(u - 0.5, v - 0.4);
      const handle = v <= 0.4 && d > 0.11 && d < 0.155;
      raw.set(bag || handle ? [255, 255, 255] : bg, y * (size * 3 + 1) + 1 + x * 3);
    }
    const head = Buffer.alloc(13);
    head.writeUInt32BE(size, 0); head.writeUInt32BE(size, 4); head[8] = 8; head[9] = 2;
    const png = Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), chunk("IHDR", head), chunk("IDAT", zlib.deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
    return new Response(png, { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400" } });
  },
};
