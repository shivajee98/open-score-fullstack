import React from 'react';
import ToastContainer from '@/components/ui/Toast';
import MobileNav from '@/components/MobileNav';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <ToastContainer />
            {children}
            <MobileNav />
        </>
    );
}
