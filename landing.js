"use strict";
// Public main page for Buildora (shown to visitors who are not logged in).
const FEATURES = [
  ["📱", "Mobile-first shop", "Looks like an app on every phone, tablet and computer."],
  ["💬", "WhatsApp orders", "Every order reaches you on WhatsApp with items, total and address."],
  ["💸", "0% commission", "Customers pay you directly. Buildora never takes a cut of your sales."],
  ["🎨", "Colourful templates", "Pick a look, change colours, fonts, banners and sections."],
  ["🌐", "Your own web address", "yourshop.buildora.in, ready the moment you sign up."],
  ["📲", "Install on phone", "Customers and you can add the shop to the home screen."],
];
const STEPS = [["Sign up", "Create your account with email."], ["Add products", "Photos, prices and categories."], ["Pick a design", "Choose a template and make it yours."], ["Share your link", "Send it on WhatsApp and start selling."]];
const FAQ = [
  ["Do I pay commission on orders?", "No. Orders and payments are between you and your customer. You only pay your monthly or yearly plan."],
  ["Do I need technical knowledge?", "No. Everything is done from your phone: add products, choose a design and publish."],
  ["What happens if my plan ends?", "You get a grace period. After that your website is hidden, but your products and orders are never deleted. Renew and it comes back."],
  ["Can customers pay online?", "Customers place the order and you confirm it on WhatsApp. Online payment at checkout is not part of the shop yet."],
  ["Can I change my design later?", "Yes, any time. Changes go live only when you press Publish."],
];
const COMPARE = [
  ["Ready in minutes", true, false], ["Orders on WhatsApp", true, false], ["No commission on sales", true, true],
  ["Install like an app", true, false], ["Needs a developer", false, true],
];

async function landingView() {
  appTabs(null);
  appManifest("Buildora", "#7c3aed");
  const [plans, settings] = await Promise.all([
    db.from("plans").select("*").order("monthly_paise").then((r) => r.data || []),
    db.from("settings").select("trial_days").maybeSingle().then((r) => r.data),
  ]);
  const trial = settings?.trial_days;
  show(html`<nav class="topbar"><b>🛍️ Buildora</b><span><a href="#themes">Templates</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a><a class="btn" href="#join">${trial ? `Free ${trial}-day trial` : "Start free"}</a></span></nav>
    <div class="hero"><div><h1>Your shop website, ready in minutes</h1>
      <p>Sell on WhatsApp with your own colourful online shop. No commission. No coding.</p>
      <p><a class="btn light" href="#join">${trial ? `Start ${trial}-day free trial` : "Get started"}</a> <a class="btn ghost" href="#themes">See templates</a></p>
      <small>✔ No card needed &nbsp; ✔ Works on any phone &nbsp; ✔ Your data is never deleted</small></div></div>
    <div id="notes"></div>
    <section class="tiles">${FEATURES.map(([i, t, d]) => html`<div class="card"><div class="big">${i}</div><b>${t}</b><p>${d}</p></div>`)}</section>
    <section id="themes"><h2>Templates for every kind of shop</h2><p>Each one is fully editable.</p>
      <div class="gallery">${Object.entries(TEMPLATES).map(([name, t]) => html`<div class="theme" style="background:${t.bg};border-color:${t.primary};font-family:'${t.font}',sans-serif">
        <div class="swatch" style="background:linear-gradient(120deg,${t.primary},${t.accent})">${t.icon}</div><b style="text-transform:capitalize">${name}</b><small>${t.tagline}</small><a href="?demo=${name}">▶ Live preview</a></div>`)}</div></section>
    <section><h2>Start selling in 4 steps</h2><div class="steps">${STEPS.map(([t, d], i) => html`<div class="card"><span class="num">${i + 1}</span><b>${t}</b><p>${d}</p></div>`)}</div></section>
    <section id="pricing"><h2>Simple pricing</h2><p>Monthly or yearly. ${trial ? `${trial} days free to try.` : ""}</p>
      <div class="gallery">${plans.map((p, i) => html`<div class="card plan ${i === 1 ? "pop" : ""}">${i === 1 ? html`<small class="badge">Most popular</small>` : ""}
        <h3>${p.name}</h3>${p.intro_paise ? html`<p class="offerchip">🎉 First month only ${rupees(p.intro_paise)}</p>` : ""}<div class="price">${rupees(p.monthly_paise)}<small>/month</small></div>
        <p>or ${rupees(p.yearly_paise)} / year</p><p>${p.features}</p>
        <p>${p.product_limit ? `Up to ${p.product_limit} products` : "Unlimited products"}</p><a class="btn" href="#join">Choose ${p.name}</a></div>`)}</div></section>
    <section><h2>Why Buildora</h2><table class="compare"><tr><th></th><th>Buildora</th><th>Custom developer</th></tr>
      ${COMPARE.map(([n, a, b]) => html`<tr><td>${n}</td><td>${a ? "✅" : "—"}</td><td>${b ? "✅" : "—"}</td></tr>`)}</table></section>
    <section id="faq"><h2>Questions</h2>${FAQ.map(([q, a]) => html`<details class="card"><summary>${q}</summary><p>${a}</p></details>`)}</section>
    <section id="join"><form data-do="auth" class="card">
      <h2>${trial ? `Start your ${trial}-day free trial` : "Create your shop"}</h2>
      <input name="email" type="email" placeholder="Email" required>
      <input name="password" type="password" placeholder="Password (8+ characters)" minlength="8" required>
      <div class="row"><button name="mode" value="signup">Sign up</button><button name="mode" value="login">Log in</button></div>
      <p><button type="button" data-click="forgot">Forgot password?</button></p></form></section>
    <footer><b>Buildora</b><p>Online shops for small businesses in India.</p><p id="support"></p></footer>`);
  decorateHome();
}
