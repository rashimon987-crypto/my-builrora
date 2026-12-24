import { applyPayment, hmac, json, same } from "./_lib.js";

export default {
  async fetch(request) {
    if (request.method !== "POST") return json({ error: "POST only" }, 405);
    try {
      const b = await request.json();
      const expected = hmac(`${b.razorpay_order_id}|${b.razorpay_payment_id}`, process.env.RAZORPAY_KEY_SECRET);
      if (!same(expected, b.razorpay_signature)) return json({ error: "Payment verification failed" }, 400);
      await applyPayment(b.razorpay_order_id, b.razorpay_payment_id);
      return json({ ok: true });
    } catch (err) {
      console.error(err);
      return json({ error: "Could not confirm the payment" }, 500);
    }
  },
};
