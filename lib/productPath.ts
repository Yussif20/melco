// Some product names contain "/" (e.g. "6200/07025(AAD)"). An encoded slash
// (%2F) is treated as a path separator by Vercel's routing, so product URLs put
// each "/" in the name into its own segment and the page is a catch-all route.

/** URL path for a product name, relative to /[locale]/products/[category]/. */
export function productNameToPath(name: string): string {
  return name.split("/").map(encodeURIComponent).join("/");
}

/** Product name from the catch-all route segments. */
export function productNameFromSegments(segments: string[]): string {
  return segments
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    })
    .join("/");
}
