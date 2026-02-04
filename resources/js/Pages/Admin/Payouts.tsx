import DashboardLayout from '@/Layouts/DashboardLayout';
import { Construction } from 'lucide-react';
import { Link } from '@/lib/next-compat';

export default function AdminPayouts() {
    return (
        <DashboardLayout>
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
                <Construction size={48} className="text-slate-300 mb-4" />
                <h1 className="text-xl font-black text-slate-900 mb-2">Payouts Management</h1>
                <p className="text-slate-500 text-sm mb-6">This module is under construction.</p>
                <Link href="/admin" className="px-4 py-2 bg-slate-900 text-white rounded-lg font-bold text-xs uppercase tracking-widest">
                    Back to Dashboard
                </Link>
            </div>
        </DashboardLayout>
    );
}
