import { defineLive } from "next-sanity/live";
import { client } from "@/sanity/client";

// Server-only viewer token (never NEXT_PUBLIC_). Only used in draft mode.
const token = process.env.SANITY_API_READ_TOKEN || false;

// Without a Sanity project ID there is no client: fall back to empty content
// so the site still builds and renders its built-in fallback content.
const live = client
  ? defineLive({ client, browserToken: token, serverToken: token })
  : {
      sanityFetch: async () => ({ data: null }),
      SanityLive: () => null,
    };

export const { sanityFetch, SanityLive } = live;
