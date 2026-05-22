import React from 'react';
import AdminSidebar from './AdminSidebar';
import { Outlet } from 'react-router-dom';

interface AdminLayoutProps {
  children?: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="flex bg-surface-dim min-h-screen">
      <AdminSidebar />
      <div className="flex-1 md:ml-64 w-full">
        {/* Konten akan di-render di sini */}
        <main>{children || <Outlet />}</main>
      </div>
    </div>
  );
}