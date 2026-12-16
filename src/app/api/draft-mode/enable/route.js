import { defineEnableDraftMode } from "next-sanity/draft-mode";

import { client } from "@/sanity/client";

const token = process.env.SANITY_API_READ_TOKEN;

/**
 * Draft mode is only enabled for requests carrying a URL signed by Sanity
 * (validated against the project with the read token). The redirect target is
 * restricted to relative paths by next-sanity, so this is not an open redirect.
 * Without a Sanity client (no project ID) the route does not exist.
 */
export const { GET } = client
  ? defineEnableDraftMode({ client: client.withConfig({ token }) })
  : { GET: () => new Response("Not found", { status: 404 }) };
