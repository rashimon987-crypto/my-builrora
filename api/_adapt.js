// Lets the same handlers in api/ run on Cloudflare Pages Functions (Vercel ignores files starting with "_").
// Cloudflare passes secrets in ctx.env; the handlers read process.env, so copy them across first.
export const adapt = (mod) => (ctx) => {
  globalThis.process ??= { env: {} };
  for (const [k, v] of Object.entries(ctx.env || {})) if (typeof v === "string") process.env[k] = v;
  return mod.fetch(ctx.request);
};

