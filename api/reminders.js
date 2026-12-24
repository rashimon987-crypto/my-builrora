import { json, same, supa } from "./_lib.js";

// Run daily by Vercel Cron, which sends CRON_SECRET in the Authorization header.
export default {
  async fetch(request) {
    const secret = process.env.CRON_SECRET;
    if (!secret || !same(request.headers.get("authorization"), `Bearer ${secret}`)) return json({ error: "Not allowed" }, 401);
    const due = await supa("/rest/v1/rpc/due_reminders", { method: "POST", body: "{}" });
    let sent = 0;
    for (const r of due) {
      const date = new Date(r.ends_at).toLocaleDateString("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" });
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM, to: r.email,
          subject: r.kind === "soon" ? `Your Buildora plan ends on ${date}` : "Your Buildora plan has expired",
          text: `${r.shop_name}: your plan ${r.kind === "soon" ? "ends" : "ended"} on ${date}. Log in to your dashboard to renew. Your data is safe.`,
        }),
      });
      if (!res.ok) { console.error(res.status, await res.text()); continue; }
      await supa("/rest/v1/reminders", { method: "POST", body: JSON.stringify({ shop_id: r.shop_id, ends_at: r.ends_at, kind: r.kind }) });
      sent++;
    }
    return json({ sent, due: due.length });
  },
};
