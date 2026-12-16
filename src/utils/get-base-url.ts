const withProtocol = (value: string) =>
  /^https?:\/\//.test(value) ? value : `https://${value}`;

export const getBaseUrl = () => {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) {
    return withProtocol(explicit).replace(/\/$/, "");
  }

  if (
    process.env.VERCEL_ENV === "production" &&
    process.env.VERCEL_PROJECT_PRODUCTION_URL
  ) {
    return withProtocol(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  }
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return withProtocol(process.env.VERCEL_URL);
  }

  return "http://localhost:3000";
};
