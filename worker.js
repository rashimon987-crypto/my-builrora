// Cloudflare Worker: serves the /api/* handlers; every other file is served from the static assets.
import createOrder from "./api/create-order.js";
import verify from "./api/verify.js";
import webhook from "./api/webhook.js";
import reminders from "./api/reminders.js";
import manifest from "./api/manifest.js";
import icon from "./api/icon.js";
import { adapt } from "./api/_adapt.js";

const routes = { "/api/create-order": createOrder, "/api/verify": verify, "/api/webhook": webhook, "/api/reminders": reminders, "/api/manifest": manifest, "/api/icon": icon };

export default {
  async fetch(request, env) {
    const handler = routes[new URL(request.url).pathname];
    if (handler) return adapt(handler)({ request, env });
    return env.ASSETS.fetch(request);
  },
};
