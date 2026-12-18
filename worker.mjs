import openNext from "./.open-next/worker.js";
export * from "./.open-next/worker.js";

const site = {
  async fetch(request, env, ctx) {
    const response = await openNext.fetch(request, env, ctx);
    if (!response.headers.get("content-type")?.startsWith("text/html")) {
      return response;
    }

    // Preserve the reviewed HTML without an automatically injected analytics script.
    // Keep Next.js cache directives, including private/no-store on errors.
    const html = new Response(response.body, response);
    html.headers.append("Cache-Control", "no-transform");
    return html;
  },
};

export default site;
