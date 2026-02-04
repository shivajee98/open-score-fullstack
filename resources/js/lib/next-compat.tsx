import { router, usePage, Link as InertiaLink } from '@inertiajs/react';
import { useMemo } from 'react';

export function useRouter() {
    return {
        push: (url: string) => router.visit(url),
        replace: (url: string) => router.visit(url, { replace: true }),
        back: () => window.history.back(),
        prefetch: () => { }, // No-op for now
    };
}

export function usePathname() {
    const { url } = usePage();
    return new URL(url, 'http://localhost').pathname;
}

export function useSearchParams() {
    const { url } = usePage();

    return useMemo(() => {
        if (typeof window !== 'undefined') {
            return new URLSearchParams(window.location.search);
        }
        // Fallback for SSR
        try {
            const urlObj = new URL(url, 'http://localhost');
            return urlObj.searchParams;
        } catch (e) {
            return new URLSearchParams();
        }
    }, [url]);
}

export const Link = ({ href, children, ...props }: any) => {
    // Filter out Next.js specific props that Inertia might not like or need mapping
    const { prefetch, ...otherProps } = props;
    return (
        <InertiaLink href= { href } {...otherProps }>
            { children }
            </InertiaLink>
    );
};
