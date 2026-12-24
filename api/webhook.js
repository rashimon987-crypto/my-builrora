import { applyPayment, hmac, json, same } from "./_lib.js";

// Razorpay calls this even if the customer closed the browser after paying.
export default {
  async fetch(request) {
    if (request.method !== "POST") return json({ error: "POST only" }, 405);
    const raw = await request.text();
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!secret || !same(hmac(raw, secret), request.headers.get("x-razorpay-signature"))) return json({ error: "Bad signature" }, 400);
    try {
      const event = JSON.parse(raw);
      if (event.event === "order.paid") await applyPayment(event.payload.order.entity.id, event.payload.payment.entity.id);
      return json({ ok: true });
    } catch (err) {
      console.error(err);
      return json({ error: "Failed" }, 500); // Razorpay retries
    }
  },
};
