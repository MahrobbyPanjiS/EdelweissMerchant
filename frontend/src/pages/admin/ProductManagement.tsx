import React, { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';

export default function ProductManagement() {
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  return (
    <AdminLayout>
      <div className="flex-1 overflow-y-auto p-lg lg:p-xl space-y-xl">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Product Inventory</h2>
            <p className="font-body-base text-body-base text-on-surface-variant mt-xs">Manage ranks, items, and plugins available in the store.</p>
          </div>
          <button className="bg-primary-container text-[#000000] font-body-bold text-body-bold py-sm px-lg rounded-lg aether-glow scale-95 active:scale-90 transition-all flex items-center justify-center gap-sm shrink-0">
            <span className="material-symbols-outlined font-bold text-[20px]">add</span>
            New Item
          </button>
        </div>

        {/* Stats/Filters Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-md">
          <div className="bg-[#0d0d0f] obsidian-border rounded-lg p-md relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-container to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Total Products</p>
            <p className="font-headline-lg text-headline-lg text-primary mt-sm">142</p>
          </div>
          <div className="bg-[#0d0d0f] obsidian-border rounded-lg p-md relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tertiary-container to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Active Ranks</p>
            <p className="font-headline-lg text-headline-lg text-tertiary mt-sm">12</p>
          </div>
          <div className="bg-[#0d0d0f] obsidian-border rounded-lg p-md md:col-span-2 flex items-center gap-md">
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">filter_list</span>
              <select 
                value={typeFilter} 
                onChange={(e) => setTypeFilter(e.target.value)} 
                className="w-full bg-[#0f0f13] border border-outline-variant rounded-md py-sm pl-xl pr-md text-on-surface font-body-base focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container appearance-none"
              >
                <option value="all">All Types</option>
                <option value="ranks">Ranks</option>
                <option value="items">Items</option>
                <option value="plugins">Plugins</option>
              </select>
            </div>
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">rule</span>
              <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)} 
                className="w-full bg-[#0f0f13] border border-outline-variant rounded-md py-sm pl-xl pr-md text-on-surface font-body-base focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container appearance-none"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="deprecated">Deprecated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Table Module */}
        <div className="bg-[#0d0d0f] obsidian-border rounded-xl overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-surface-variant via-primary-container/20 to-surface-variant"></div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#3d3d3d] bg-surface-container-lowest/50">
                  <th className="py-md px-lg font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest whitespace-nowrap">Product Name</th>
                  <th className="py-md px-lg font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest whitespace-nowrap">Type</th>
                  <th className="py-md px-lg font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest whitespace-nowrap">Price</th>
                  <th className="py-md px-lg font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest whitespace-nowrap">Status</th>
                  <th className="py-md px-lg font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest whitespace-nowrap text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3d3d3d] font-body-base text-body-base">
                {/* Row 1 */}
                <tr className="hover:bg-surface-container/50 transition-colors group">
                  <td className="py-md px-lg">
                    <div className="flex items-center gap-md">
                      <div className="w-10 h-10 rounded bg-[#1a1a24] obsidian-border flex items-center justify-center text-tertiary group-hover:border-tertiary/50 transition-colors relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-tertiary/10 to-transparent"></div>
                        <span className="material-symbols-outlined relative z-10">workspace_premium</span>
                      </div>
                      <div>
                        <div className="font-body-bold text-on-surface">Obsidian Overlord</div>
                        <div className="font-code text-code text-on-surface-variant mt-1 text-xs text-tertiary/70">ID: RNK-001</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-md px-lg">
                    <span className="inline-flex items-center gap-1 bg-[#1e293b] text-on-surface px-2 py-1 rounded-md text-sm border border-[#3d3d3d]">
                      <span className="material-symbols-outlined text-[16px] text-tertiary">star</span>
                      Rank
                    </span>
                  </td>
                  <td className="py-md px-lg font-code text-on-surface">Rp 149.900</td>
                  <td className="py-md px-lg">
                    <span className="inline-flex items-center gap-1.5 text-primary">
                      <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
                      Active
                    </span>
                  </td>
                  <td className="py-md px-lg text-right">
                    <div className="flex items-center justify-end gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container-highest">
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button className="p-1.5 text-on-surface-variant hover:text-error transition-colors rounded hover:bg-error-container/20">
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
                {/* Row 2 */}
                <tr className="hover:bg-surface-container/50 transition-colors group">
                  <td className="py-md px-lg">
                    <div className="flex items-center gap-md">
                      <div className="w-10 h-10 rounded bg-[#1a1a24] obsidian-border flex items-center justify-center text-primary group-hover:border-primary/50 transition-colors">
                        <span className="material-symbols-outlined">swords</span>
                      </div>
                      <div>
                        <div className="font-body-bold text-on-surface">Aether Blade (Cosmetic)</div>
                        <div className="font-code text-code text-on-surface-variant mt-1 text-xs">ID: ITM-042</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-md px-lg">
                    <span className="inline-flex items-center gap-1 bg-[#1e293b] text-on-surface px-2 py-1 rounded-md text-sm border border-[#3d3d3d]">
                      <span className="material-symbols-outlined text-[16px] text-primary">category</span>
                      Item
                    </span>
                  </td>
                  <td className="py-md px-lg font-code text-on-surface">Rp 9.900</td>
                  <td className="py-md px-lg">
                    <span className="inline-flex items-center gap-1.5 text-primary">
                      <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
                      Active
                    </span>
                  </td>
                  <td className="py-md px-lg text-right">
                    <div className="flex items-center justify-end gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container-highest">
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button className="p-1.5 text-on-surface-variant hover:text-error transition-colors rounded hover:bg-error-container/20">
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
                {/* Row 3 */}
                <tr className="hover:bg-surface-container/50 transition-colors group opacity-60">
                  <td className="py-md px-lg">
                    <div className="flex items-center gap-md">
                      <div className="w-10 h-10 rounded bg-[#1a1a24] obsidian-border flex items-center justify-center text-on-surface-variant group-hover:border-outline-variant transition-colors">
                        <span className="material-symbols-outlined">extension</span>
                      </div>
                      <div>
                        <div className="font-body-bold text-on-surface line-through">Legacy Economy Sync</div>
                        <div className="font-code text-code text-on-surface-variant mt-1 text-xs">ID: PLG-011</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-md px-lg">
                    <span className="inline-flex items-center gap-1 bg-[#1e293b] text-on-surface px-2 py-1 rounded-md text-sm border border-[#3d3d3d]">
                      <span className="material-symbols-outlined text-[16px] text-on-surface-variant">extension</span>
                      Plugin
                    </span>
                  </td>
                  <td className="py-md px-lg font-code text-on-surface">--</td>
                  <td className="py-md px-lg">
                    <span className="inline-flex items-center gap-1.5 text-on-surface-variant">
                      <span className="w-2 h-2 rounded-full bg-outline"></span>
                      Deprecated
                    </span>
                  </td>
                  <td className="py-md px-lg text-right">
                    <div className="flex items-center justify-end gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container-highest">
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button className="p-1.5 text-on-surface-variant hover:text-error transition-colors rounded hover:bg-error-container/20">
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
                {/* Row 4 */}
                <tr className="hover:bg-surface-container/50 transition-colors group">
                  <td className="py-md px-lg">
                    <div className="flex items-center gap-md">
                      <div className="w-10 h-10 rounded bg-[#1a1a24] obsidian-border flex items-center justify-center text-primary group-hover:border-primary/50 transition-colors">
                        <span className="material-symbols-outlined">key</span>
                      </div>
                      <div>
                        <div className="font-body-bold text-on-surface">Void Crate Key</div>
                        <div className="font-code text-code text-on-surface-variant mt-1 text-xs">ID: ITM-089</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-md px-lg">
                    <span className="inline-flex items-center gap-1 bg-[#1e293b] text-on-surface px-2 py-1 rounded-md text-sm border border-[#3d3d3d]">
                      <span className="material-symbols-outlined text-[16px] text-primary">category</span>
                      Item
                    </span>
                  </td>
                  <td className="py-md px-lg font-code text-on-surface">Rp 2.400</td>
                  <td className="py-md px-lg">
                    <span className="inline-flex items-center gap-1.5 text-primary">
                      <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
                      Active
                    </span>
                  </td>
                  <td className="py-md px-lg text-right">
                    <div className="flex items-center justify-end gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container-highest">
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button className="p-1.5 text-on-surface-variant hover:text-error transition-colors rounded hover:bg-error-container/20">
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#3d3d3d] bg-[#0f0f13] p-sm px-lg flex items-center justify-between text-sm">
            <span className="text-on-surface-variant font-code">Showing 1-4 of 142</span>
            <div className="flex gap-xs">
              <button onClick={() => setPage(Math.max(1, page - 1))} className="p-1 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container disabled:opacity-50" disabled={page === 1}>
                <span className="material-symbols-outlined text-[18px]">chevron_left</span>
              </button>
              <button onClick={() => setPage(page + 1)} className="p-1 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container">
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}