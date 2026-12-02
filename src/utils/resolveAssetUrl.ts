/**
 * Resolves a public asset path (such as `/images/...` or `/svg/...` managed by Sveltia CMS)
 * against Vite's `import.meta.env.BASE_URL` so assets load properly in both local dev (`/`)
 * and GitHub Pages custom domain or repository subpath deployments.
 */
export function resolveAssetUrl(assetPath?: string): string {
    if (!assetPath) {
        return '';
    }

    if (/^(?:https?:)?\/\/|^(?:data|blob):/i.test(assetPath)) {
        return assetPath;
    }

    const baseUrl = import.meta.env.BASE_URL || '/';
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    const cleanPath = assetPath.replace(/^\/+/, '');

    return `${normalizedBase}${cleanPath}`;
}
