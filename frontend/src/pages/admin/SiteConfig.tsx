import React, { useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';

export default function SiteConfig() {
  const [serverName, setServerName] = useState('Edelweiss Main');
  const [serverIP, setServerIP] = useState('play.edelweisscraft.net');
  const [motd, setMotd] = useState('§bWelcome to Edelweiss Craft! \\n§7Survival • Economy • Custom Items');
  const [storeEnabled, setStoreEnabled] = useState(true);
  const [maintenance, setMaintenance] = useState(false);
  const [discordMain, setDiscordMain] = useState('https://discord.com/api/webhooks/123456789/abcdefg...');
  const [discordSales, setDiscordSales] = useState('');
  const [currency, setCurrency] = useState('IDR');

  return (
    <AdminLayout>
      <div className="p-lg md:p-xl max-w-[1280px] mx-auto w-full flex flex-col gap-section-gap pb-section-gap">
        {/* Page Header */}
        <div>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-xs">Site Configuration</h2>
          <p className="font-body-base text-body-base text-on-surface-variant">Manage core server settings, integrations, and maintenance states.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
          {/* Main Forms Column */}
          <div className="lg:col-span-2 flex flex-col gap-gutter">
            {/* General Settings Panel */}
            <section className="bg-[#0d0d0f] obsidian-border rounded-lg p-lg relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary-container to-transparent opacity-50"></div>
              <div className="flex items-center gap-sm mb-lg border-b border-outline-variant pb-sm">
                <span className="material-symbols-outlined text-primary-container">dns</span>
                <h3 className="font-body-bold text-body-bold text-on-surface">General Server Settings</h3>
              </div>
              <form className="flex flex-col gap-md" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-on-surface-variant uppercase" htmlFor="serverName">Server Name</label>
                    <div className="relative input-glow rounded">
                      <input 
                        id="serverName" 
                        type="text" 
                        value={serverName} 
                        onChange={(e) => setServerName(e.target.value)} 
                        className="block w-full px-sm py-sm border border-outline-variant rounded bg-[#0f0f13] text-on-surface focus:outline-none focus:ring-0 font-body-base text-body-base" 
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-on-surface-variant uppercase" htmlFor="serverIP">IP Address / Domain</label>
                    <div className="relative input-glow rounded">
                      <input 
                        id="serverIP" 
                        type="text" 
                        value={serverIP} 
                        onChange={(e) => setServerIP(e.target.value)} 
                        className="block w-full px-sm py-sm border border-outline-variant rounded bg-[#0f0f13] text-on-surface focus:outline-none focus:ring-0 font-code text-code text-primary-fixed-dim" 
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-xs mt-sm">
                  <label className="font-label-caps text-label-caps text-on-surface-variant uppercase" htmlFor="motd">Message of the Day (MOTD)</label>
                  <div className="relative input-glow rounded">
                    <textarea 
                      id="motd" 
                      rows={2} 
                      value={motd} 
                      onChange={(e) => setMotd(e.target.value)} 
                      className="block w-full px-sm py-sm border border-outline-variant rounded bg-[#0f0f13] text-on-surface focus:outline-none focus:ring-0 font-code text-code"
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-sm">
                  <button type="button" className="bg-surface-container-highest hover:bg-surface-variant text-on-surface font-body-bold text-body-bold py-sm px-md rounded obsidian-border scale-95 active:scale-90 transition-all">
                    Save General
                  </button>
                </div>
              </form>
            </section>

            {/* Integrations Panel */}
            <section className="bg-[#0d0d0f] obsidian-border rounded-lg p-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary-container to-transparent opacity-50"></div>
              <div className="flex items-center gap-sm mb-lg border-b border-outline-variant pb-sm">
                <span className="material-symbols-outlined text-primary-container">webhook</span>
                <h3 className="font-body-bold text-body-bold text-on-surface">Integrations & Webhooks</h3>
              </div>
              <form className="flex flex-col gap-md" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant uppercase" htmlFor="discordMain">Discord Main Webhook URL</label>
                  <div className="relative input-glow rounded">
                    <input 
                      id="discordMain" 
                      type="password" 
                      value={discordMain} 
                      onChange={(e) => setDiscordMain(e.target.value)} 
                      className="block w-full px-sm py-sm border border-outline-variant rounded bg-[#0f0f13] text-on-surface focus:outline-none focus:ring-0 font-code text-code" 
                    />
                  </div>
                  <p className="text-xs text-outline">Used for server status announcements and major alerts.</p>
                </div>
                <div className="flex flex-col gap-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant uppercase" htmlFor="discordSales">Discord Sales Webhook URL</label>
                  <div className="relative input-glow rounded">
                    <input 
                      id="discordSales" 
                      type="password" 
                      placeholder="Enter webhook URL for store purchases" 
                      value={discordSales} 
                      onChange={(e) => setDiscordSales(e.target.value)} 
                      className="block w-full px-sm py-sm border border-outline-variant rounded bg-[#0f0f13] text-on-surface focus:outline-none focus:ring-0 font-code text-code" 
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-sm">
                  <button type="button" className="bg-surface-container-highest hover:bg-surface-variant text-on-surface font-body-bold text-body-bold py-sm px-md rounded obsidian-border scale-95 active:scale-90 transition-all">
                    Save Integrations
                  </button>
                </div>
              </form>
            </section>
          </div>

          {/* Side Panel Column */}
          <div className="flex flex-col gap-gutter">
            {/* Store Settings */}
            <section className="bg-[#0d0d0f] obsidian-border rounded-lg p-lg">
              <div className="flex items-center gap-sm mb-lg border-b border-outline-variant pb-sm">
                <span className="material-symbols-outlined text-tertiary-container">shopping_cart</span>
                <h3 className="font-body-bold text-body-bold text-on-surface">Store Config</h3>
              </div>
              <form className="flex flex-col gap-md" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant uppercase" htmlFor="currency">Store Currency</label>
                  <div className="relative input-glow rounded">
                    <select 
                      id="currency" 
                      value={currency} 
                      onChange={(e) => setCurrency(e.target.value)} 
                      className="block w-full px-sm py-sm border border-outline-variant rounded bg-[#0f0f13] text-on-surface focus:outline-none focus:ring-0 font-body-base text-body-base appearance-none"
                    >
                      <option value="IDR">IDR (Rp)</option>
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="CREDITS">Virtual Credits</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-sm text-outline">
                      <span className="material-symbols-outlined">expand_more</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-sm p-sm bg-surface-container-low rounded obsidian-border">
                  <span className="font-body-bold text-body-bold text-on-surface">Enable Store</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={storeEnabled} onChange={(e) => setStoreEnabled(e.target.checked)} />
                    <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container"></div>
                  </label>
                </div>
              </form>
            </section>

            {/* Danger Zone / Maintenance */}
            <section className="bg-[#0d0d0f] border border-error-container rounded-lg p-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-error to-transparent opacity-50"></div>
              <div className="flex items-center gap-sm mb-lg border-b border-error-container pb-sm">
                <span className="material-symbols-outlined text-error">warning</span>
                <h3 className="font-body-bold text-body-bold text-error">System State</h3>
              </div>
              <div className="flex flex-col gap-md">
                <p className="font-body-base text-body-base text-on-surface-variant text-sm">Activating maintenance mode will kick all non-admin players and display the maintenance MOTD.</p>
                <div className="flex items-center justify-between p-sm bg-surface-container-low border border-error-container/30 rounded">
                  <span className="font-body-bold text-body-bold text-on-surface">Maintenance Mode</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={maintenance} onChange={(e) => setMaintenance(e.target.checked)} />
                    <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-error"></div>
                  </label>
                </div>
                <button type="button" className="mt-sm w-full bg-surface-container-lowest text-error hover:bg-error hover:text-on-error font-body-bold text-body-bold py-sm px-md rounded border border-error scale-95 active:scale-90 transition-all">
                  Restart Server
                </button>
              </div>
            </section>
          </div>
        </div>

        {/* Global Save CTA */}
        <div className="fixed bottom-lg right-lg z-50">
          <button className="bg-primary-container text-[#000000] font-body-bold text-body-bold py-md px-lg rounded-lg obsidian-glow scale-95 active:scale-90 transition-transform hover:shadow-[0_0_25px_rgba(34,211,238,0.7)] flex items-center gap-sm">
            <span className="material-symbols-outlined">save</span>
            Apply All Changes
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}