/*
 * The Worker Cloudflare runs. Starting Next.js costs about 100 ms of CPU and
 * the free plan allows 10, so the shop and newsletter requests go straight to
 * their route handlers. Everything else goes to the OpenNext build.
 */

// @ts-ignore: written by the OpenNext build
import { runWithCloudflareRequestContext } from "./.open-next/cloudflare/init.js";
// @ts-ignore: written by the OpenNext build
import site from "./.open-next/worker.js";
import { POST as checkout } from "./app/api/checkout/route";
import { GET as download } from "./app/api/download/route";
import { GET as order } from "./app/api/order/route";
import { POST as stripeWebhook } from "./app/api/stripe/webhook/route";
import {
  OPTIONS as subscribeOptions,
  POST as subscribe,
} from "./app/api/subscribe/route";

type Handler = (request: Request) => Response | Promise<Response>;

const direct: Record<string, Handler> = {
  "POST /api/checkout": checkout,
  "GET /api/download": download,
  "GET /api/order": order,
  "POST /api/stripe/webhook": stripeWebhook,
  "POST /api/subscribe": subscribe,
  "OPTIONS /api/subscribe": subscribeOptions,
};

export default {
  fetch(request: Request, env: unknown, ctx: unknown) {
    const url = new URL(request.url);
    if (url.hostname === "gafaraleshe.com") {
      url.hostname = "www.gafaraleshe.com";
      return Response.redirect(url.toString(), 308);
    }

    const handler = direct[`${request.method} ${url.pathname}`];
    return handler
      ? runWithCloudflareRequestContext(request, env, ctx, () =>
          handler(request)
        )
      : site.fetch(request, env, ctx);
  },
};
