/**
 * Prefix a public-folder asset path with the deployment basePath.
 *
 * Next.js automatically prefixes <Link> navigation and the _next/ bundle with
 * `basePath`, but it does NOT touch raw references to files in /public such as
 * `<img src="/images/...">` or `<a href="/cv.pdf">`. On the GitHub Pages
 * project site those must resolve under `/Ismael-Mohsen`, so wrap them here.
 *
 * In local dev / root deployments NEXT_PUBLIC_BASE_PATH is "" and this is a
 * no-op. Absolute URLs (http, mailto, etc.) are returned untouched.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
    if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("mailto:") || path.startsWith("#")) {
        return path;
    }
    const normalized = path.startsWith("/") ? path : `/${path}`;
    return `${BASE_PATH}${normalized}`;
}
