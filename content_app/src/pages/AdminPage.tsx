import React from 'react';
import { LayoutDashboard, Users, FileText, BarChart3, Download, Settings, LogOut } from 'lucide-react';
import { Card, Button, TrustBadge } from '../components/ui/core';

export const AdminPage: React.FC = () => {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Admin Dashboard</h2>
          <p className="text-sm text-muted-text">Researcher Interface (Thesis 2026)</p>
        </div>
        <div className="p-2 bg-surface rounded-full text-medical-maroon">
          <Settings size={20} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
         <StatCard icon={<Users size={20}/>} label="Total Peserta" value="128" />
         <StatCard icon={<FileText size={20}/>} label="Completion" value="94%" />
         <StatCard icon={<LayoutDashboard size={20}/>} label="Avg Delay" value="8m" />
         <StatCard icon={<BarChart3 size={20}/>} label="Posttest ↑" value="+42%" />
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold">Aksi Cepat</h3>
        <Card className="p-0 overflow-hidden divide-y divide-border-soft">
           <AdminLink label="Ekspor Data (CSV)" icon={<Download size={18}/>} />
           <AdminLink label="Edit Pertanyaan" icon={<FileText size={18}/>} />
           <AdminLink label="Reset Semua Sesi" icon={<Settings size={18}/>} />
           <AdminLink label="Logout" icon={<LogOut size={18}/>} className="text-red-500" />
        </Card>
      </div>

      <Card className="bg-surface/50 border-none">
        <div className="space-y-4">
          <h4 className="font-bold text-sm">Status Server Penelitian</h4>
          <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             <span className="text-xs font-semibold text-green-700">DATABASE AKTIF</span>
          </div>
          <p className="text-[10px] text-muted-text leading-tight">
            Sinkronisasi data otomatis berjalan setiap 5 menit. Terakhir diperbarui: {new Date().toLocaleTimeString()}
          </p>
        </div>
      </Card>
    </div>
  );
};

const StatCard = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
  <Card className="p-4 space-y-2">
    <div className="text-medical-maroon">{icon}</div>
    <div className="space-y-0.5">
       <p className="text-[10px] uppercase tracking-wider font-bold text-muted-text">{label}</p>
       <p className="text-2xl font-extrabold">{value}</p>
    </div>
  </Card>
);

const AdminLink = ({ label, icon, className = "" }: { label: string, icon: React.ReactNode, className?: string }) => (
  <button className={`w-full flex items-center justify-between p-5 hover:bg-surface transition-colors ${className}`}>
    <span className="text-sm font-bold">{label}</span>
    <div className="opacity-50">{icon}</div>
  </button>
);
