import { describe, expect, it } from 'vitest';
import { resolveAssetUrl } from './resolveAssetUrl';

describe('resolveAssetUrl', () => {
    it('returns empty string for empty or undefined paths', () => {
        expect(resolveAssetUrl()).toBe('');
        expect(resolveAssetUrl('')).toBe('');
    });

    it('preserves external HTTP, protocol-relative, and data URLs', () => {
        expect(resolveAssetUrl('https://leowebguy.com/images/leo.jpg')).toBe('https://leowebguy.com/images/leo.jpg');
        expect(resolveAssetUrl('//github.com/leowebguy')).toBe('//github.com/leowebguy');
        expect(resolveAssetUrl('data:image/svg+xml;base64,PHN2Zz4=')).toBe('data:image/svg+xml;base64,PHN2Zz4=');
    });

    it('resolves root-relative CMS asset paths against BASE_URL', () => {
        expect(resolveAssetUrl('/images/leo.jpg')).toBe('/images/leo.jpg');
        expect(resolveAssetUrl('/svg/php.svg')).toBe('/svg/php.svg');
        expect(resolveAssetUrl('images/leo.jpg')).toBe('/images/leo.jpg');
    });
});
