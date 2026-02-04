'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from "@/lib/next-compat"; // keeping compat for router hooks
import { usePage } from '@inertiajs/react';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const { auth } = usePage().props as any;
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    // Effect for redirect logic based on auth state
    useEffect(() => {
        // Public pages that don't require auth
        const publicPaths = ['/', '/auth/onboarding', '/auth/merchant-onboarding'];
        const isPublicPath = publicPaths.includes(pathname);

        if (!auth?.user) {
            // Not authenticated - but allow access to public pages
            if (!isPublicPath) {
                window.location.href = '/';
            }
            return;
        }

        const user = auth.user;

        // Enforce onboarding
        const isOnboardingPath = pathname === '/auth/onboarding' || pathname === '/auth/merchant-onboarding';
        if (!user.is_onboarded && !isOnboardingPath) {
            // Allow Merchants to access dashboard to claim cashback - logic from before
            if (user.role === 'MERCHANT' && pathname.startsWith('/customer')) {
                // proceed
            } else {
                router.push(user.role === 'MERCHANT' ? '/auth/merchant-onboarding' : '/auth/onboarding');
                return;
            }
        }

        // Prevent access to wrong roles
        if (pathname.startsWith('/admin') && user.role !== 'ADMIN') {
            router.push('/customer');
            return;
        }

        // Sync to localStorage for legacy components that might still read it (optional but good for compat)
        if (typeof window !== 'undefined') {
            localStorage.setItem('user', JSON.stringify(user));
        }

    }, [auth, pathname, router]);

    // Public pages render immediately without auth check
    const publicPaths = ['/', '/auth/onboarding', '/auth/merchant-onboarding'];
    if (publicPaths.includes(pathname)) {
        return <>{children}</>;
    }

    // Render logic for protected pages
    if (!auth?.user) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    // Authorization successful (or pending check in effect)
    // We render children immediately because we have the user from server!
    return <>{children}</>;
}
