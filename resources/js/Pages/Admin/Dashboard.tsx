import { Link } from '@/lib/next-compat';
import { QrCode, LogOut, Users, DollarSign, Activity } from 'lucide-react';
import { clearAuthState } from '@/lib/api';
import DashboardLayout from '@/Layouts/DashboardLayout';

export default function AdminDashboard() {

    const handleLogout = async () => {
        await clearAuthState();
        window.location.href = '/';
    };

    return (
        <DashboardLayout>
            <div className="min-h-screen bg-slate-50 p-4 pb-24">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-xl font-black text-slate-900">Admin Panel</h1>
                        <p className="text-slate-500 font-medium text-xs">Manage OpenScore Platform</p>
                    </div>
                    <button onClick={handleLogout} className="p-2 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-red-500 hover:border-red-200 transition-all">
                        <LogOut size={20} />
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto md:max-w-none md:grid-cols-4">
                    <Link href="/admin/qr-generator" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-200 hover:-translate-y-1 transition-all group flex flex-col items-center text-center">
                        <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-sm">
                            <QrCode size={28} />
                        </div>
                        <h3 className="font-black text-slate-900">QR Generator</h3>
                        <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Create & Print</p>
                    </Link>

                    <Link href="/admin/users" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-200 hover:-translate-y-1 transition-all group flex flex-col items-center text-center">
                        <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors shadow-sm">
                            <Users size={28} />
                        </div>
                        <h3 className="font-black text-slate-900">Users</h3>
                        <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Manage Accounts</p>
                    </Link>

                    <Link href="/admin/payouts" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-200 hover:-translate-y-1 transition-all group flex flex-col items-center text-center">
                        <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors shadow-sm">
                            <DollarSign size={28} />
                        </div>
                        <h3 className="font-black text-slate-900">Payouts</h3>
                        <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Approve Requests</p>
                    </Link>

                    <Link href="/admin/logs" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl shadow-blue-900/5 hover:border-blue-200 hover:-translate-y-1 transition-all group flex flex-col items-center text-center">
                        <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-amber-600 group-hover:text-white transition-colors shadow-sm">
                            <Activity size={28} />
                        </div>
                        <h3 className="font-black text-slate-900">Logs</h3>
                        <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">System Audit</p>
                    </Link>
                </div>
            </div>
        </DashboardLayout>
    );
}
