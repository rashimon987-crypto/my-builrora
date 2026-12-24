import { json, supa } from "./_lib.js";

export default {
  async fetch(request) {
    if (request.method !== "POST") return json({ error: "POST only" }, 405);
    try {
      const { plan_id, period } = await request.json();
      if (!["month", "year"].includes(period)) return json({ error: "Invalid period" }, 400);
      const authorization = request.headers.get("authorization") || "";
      const user = await supa("/auth/v1/user", { headers: { authorization } }).catch(() => null);
      if (!user?.id) return json({ error: "Please log in again" }, 401);
      const [shop] = await supa(`/rest/v1/shops?owner_id=eq.${user.id}&select=id`);
      const [plan] = await supa(`/rest/v1/plans?id=eq.${encodeURIComponent(plan_id)}&select=*`);
      if (!shop || !plan) return json({ error: "Shop or plan not found" }, 404);
      // The price always comes from the database, never from the browser.
      let amount = period === "year" ? plan.yearly_paise : plan.monthly_paise;
      if (period === "month" && plan.intro_paise) { // first-month offer, once per shop
        const paid = await supa(`/rest/v1/payments?shop_id=eq.${shop.id}&status=eq.paid&select=id&limit=1`);
        if (!paid.length) amount = plan.intro_paise;
      }
      const res = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: "Basic " + Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64"),
        },
        body: JSON.stringify({ amount, currency: "INR" }),
      });
      if (!res.ok) throw new Error(`Razorpay ${res.status}: ${await res.text()}`);
      const order = await res.json();
      await supa("/rest/v1/payments", {
        method: "POST",
        body: JSON.stringify({ shop_id: shop.id, plan_id: plan.id, period, amount_paise: amount, razorpay_order_id: order.id }),
      });
      return json({ key: process.env.RAZORPAY_KEY_ID, order_id: order.id, amount, plan: plan.name });
    } catch (err) {
      console.error(err);
      return json({ error: "Could not start the payment" }, 500);
    }
  },
};
