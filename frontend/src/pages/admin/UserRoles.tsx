import React, { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';

export default function UserRoles() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  return (
    <AdminLayout>
      <div className="p-gutter md:p-xl flex-1 flex flex-col gap-xl">
        {/* Page Header & Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
          <div>
            <h1 className="font-headline-lg text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-xs">Role Management</h1>
            <p className="text-on-surface-variant font-code text-code">{'>'} SYSTEM.PERMISSIONS.LIST_ALL()</p>
          </div>
          <div className="flex items-center gap-sm w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">search</span>
              <input 
                type="text" 
                value={query} 
                onChange={(e) => setQuery(e.target.value)} 
                className="w-full bg-[#0f0f13] border border-[#3d3d3d] rounded-DEFAULT py-sm pl-xl pr-md text-on-surface placeholder-on-surface-variant input-glow h-12" 
                placeholder="Search user ID..." 
              />
            </div>
            <button className="h-12 px-md bg-primary-container text-black font-body-bold text-body-bold rounded-DEFAULT flex items-center gap-xs scale-95 active:scale-90 transition-transform glow-hover whitespace-nowrap">
              <span className="material-symbols-outlined">person_add</span>
              <span className="hidden md:inline">Assign Role</span>
            </button>
          </div>
        </div>

        {/* Bento Grid Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
          <div className="obsidian-card p-md rounded-lg flex flex-col gap-xs">
            <span className="text-on-surface-variant font-label-caps text-label-caps uppercase">Total Staff</span>
            <span className="font-headline-lg text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary">24</span>
          </div>
          <div className="obsidian-card p-md rounded-lg flex flex-col gap-xs">
            <span className="text-on-surface-variant font-label-caps text-label-caps uppercase">Admins</span>
            <span className="font-headline-lg text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary">3</span>
          </div>
          <div className="obsidian-card p-md rounded-lg flex flex-col gap-xs">
            <span className="text-on-surface-variant font-label-caps text-label-caps uppercase">Moderators</span>
            <span className="font-headline-lg text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-secondary-fixed-dim">12</span>
          </div>
          <div className="obsidian-card-gold p-md rounded-lg flex flex-col gap-xs relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-tertiary-container/10 to-transparent"></div>
            <span className="text-on-surface-variant font-label-caps text-label-caps uppercase relative z-10 text-tertiary-container">VIPs</span>
            <span className="font-headline-lg text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-tertiary-container relative z-10">156</span>
          </div>
        </div>

        {/* User Table Container */}
        <div className="obsidian-card rounded-lg overflow-hidden flex-1 flex flex-col">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#3d3d3d] bg-surface-container-lowest">
                  <th className="p-md font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">User ID</th>
                  <th className="p-md font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Identity</th>
                  <th className="p-md font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Clearance Level</th>
                  <th className="p-md font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Status</th>
                  <th className="p-md font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="font-code text-code text-on-surface">
                {/* Row 1 */}
                <tr className="border-b border-[#3d3d3d] table-row-hover transition-colors">
                  <td className="p-md text-primary-fixed-dim">USR-9942</td>
                  <td className="p-md">
                    <div className="flex items-center gap-sm">
                      <div className="w-8 h-8 rounded bg-surface-container flex items-center justify-center text-primary border border-outline-variant">A</div>
                      <div className="flex flex-col">
                        <span>AdminPrime</span>
                        <span className="text-xs text-on-surface-variant">sys@edelweiss.craft</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-md">
                    <span className="inline-flex items-center px-2 py-1 rounded bg-error-container/20 text-error border border-error/30 text-xs">
                      <span className="material-symbols-outlined text-[14px] mr-1">security</span> Owner
                    </span>
                  </td>
                  <td className="p-md">
                    <span className="text-[#4ade80] flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#4ade80]"></span> Online
                    </span>
                  </td>
                  <td className="p-md text-right">
                    <button className="text-on-surface-variant hover:text-primary transition-colors p-1"><span className="material-symbols-outlined">edit</span></button>
                  </td>
                </tr>
                {/* Row 2 */}
                <tr className="border-b border-[#3d3d3d] table-row-hover transition-colors">
                  <td className="p-md text-primary-fixed-dim">USR-7211</td>
                  <td className="p-md">
                    <div className="flex items-center gap-sm">
                      <div className="w-8 h-8 rounded bg-surface-container flex items-center justify-center text-primary border border-outline-variant">G</div>
                      <div className="flex flex-col">
                        <span>GhostProtocol</span>
                        <span className="text-xs text-on-surface-variant">mod1@edelweiss.craft</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-md">
                    <span className="inline-flex items-center px-2 py-1 rounded bg-secondary-container/20 text-secondary-fixed-dim border border-secondary/30 text-xs">
                      Moderator
                    </span>
                  </td>
                  <td className="p-md">
                    <span className="text-on-surface-variant flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-outline-variant"></span> Offline
                    </span>
                  </td>
                  <td className="p-md text-right">
                    <button className="text-on-surface-variant hover:text-primary transition-colors p-1"><span className="material-symbols-outlined">edit</span></button>
                  </td>
                </tr>
                {/* Row 3 */}
                <tr className="border-b border-[#3d3d3d] table-row-hover transition-colors">
                  <td className="p-md text-primary-fixed-dim">USR-4402</td>
                  <td className="p-md">
                    <div className="flex items-center gap-sm">
                      <div className="w-8 h-8 rounded bg-surface-container flex items-center justify-center text-primary border border-outline-variant">N</div>
                      <div className="flex flex-col">
                        <span>NeonRider</span>
                        <span className="text-xs text-on-surface-variant">neon@void.net</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-md">
                    <span className="inline-flex items-center px-2 py-1 rounded bg-tertiary-container/20 text-tertiary-container border border-tertiary/30 text-xs">
                      <span className="material-symbols-outlined text-[14px] mr-1">star</span> VIP
                    </span>
                  </td>
                  <td className="p-md">
                    <span className="text-[#4ade80] flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#4ade80]"></span> Online
                    </span>
                  </td>
                  <td className="p-md text-right">
                    <button className="text-on-surface-variant hover:text-primary transition-colors p-1"><span className="material-symbols-outlined">edit</span></button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-sm border-t border-[#3d3d3d] bg-surface-container-lowest flex justify-between items-center text-on-surface-variant text-sm">
            <span className="font-code pl-sm">Showing 1-3 of 24 records</span>
            <div className="flex gap-xs">
              <button onClick={() => setPage(Math.max(1, page - 1))} className="p-1 hover:text-primary transition-colors"><span className="material-symbols-outlined">chevron_left</span></button>
              <button onClick={() => setPage(page + 1)} className="p-1 hover:text-primary transition-colors"><span className="material-symbols-outlined">chevron_right</span></button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}