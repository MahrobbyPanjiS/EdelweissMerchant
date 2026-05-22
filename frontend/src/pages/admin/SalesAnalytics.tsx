import React, { useEffect, useRef } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import Chart from 'chart.js/auto';

export default function SalesAnalytics() {
  const salesRef = useRef<HTMLCanvasElement | null>(null);
  const categoryRef = useRef<HTMLCanvasElement | null>(null);
  const salesChartRef = useRef<Chart | null>(null);
  const categoryChartRef = useRef<Chart | null>(null);

  useEffect(() => {
    const colors = {
      primary: '#8aebff',
      primaryContainer: '#22d3ee',
      secondary: '#adc6ff',
      tertiary: '#ffd968',
      surfaceVariant: '#353439',
      outline: '#859397',
      gridLine: '#3d3d3d'
    };

    Chart.defaults.color = colors.outline;
    Chart.defaults.font.family = 'JetBrains Mono, monospace';
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(19, 19, 23, 0.9)';
    Chart.defaults.plugins.tooltip.titleColor = colors.primary;
    Chart.defaults.plugins.tooltip.bodyColor = '#e4e1e7';
    Chart.defaults.plugins.tooltip.borderColor = colors.gridLine;
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.cornerRadius = 4;

    if (salesRef.current) {
      const ctx = salesRef.current.getContext('2d');
      if (ctx) {
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(138,235,255,0.5)');
        gradient.addColorStop(1, 'rgba(138,235,255,0.0)');

        salesChartRef.current = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
              label: 'Revenue (Ʀ)',
              data: [12000, 19000, 15000, 22000, 18000, 32000, 28000],
              borderColor: colors.primary,
              backgroundColor: gradient,
              borderWidth: 2,
              pointBackgroundColor: '#131317',
              pointBorderColor: colors.primary,
              pointBorderWidth: 2,
              pointRadius: 4,
              pointHoverRadius: 6,
              fill: true,
              tension: 0.4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: colors.gridLine, display: true }, ticks: { color: colors.outline } },
              y: { 
                grid: { color: colors.gridLine, display: true }, 
                ticks: { 
                  color: colors.outline,
                  callback: function(value) { return Number(value) / 1000 + 'k'; }
                }, 
                beginAtZero: true 
              }
            },
            interaction: { intersect: false, mode: 'index' }
          }
        });
      }
    }

    if (categoryRef.current) {
      const ctx2 = categoryRef.current.getContext('2d');
      if (ctx2) {
        categoryChartRef.current = new Chart(ctx2, {
          type: 'doughnut',
          data: {
            labels: ['Ranks', 'Cosmetics', 'Boosts', 'Other'],
            datasets: [{
              data: [45, 30, 15, 10],
              backgroundColor: [colors.primary, colors.secondary, colors.tertiary, colors.surfaceVariant],
              borderColor: '#131317',
              borderWidth: 2,
              hoverOffset: 4
            }]
          },
          options: { 
            responsive: true, 
            maintainAspectRatio: false, 
            cutout: '75%', 
            plugins: { 
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label: function(context) { return ' ' + context.label + ': ' + context.raw + '%'; }
                }
              }
            } 
          }
        });
      }
    }

    return () => {
      salesChartRef.current?.destroy();
      categoryChartRef.current?.destroy();
    };
  }, []);

  return (
    <AdminLayout>
      <div className="flex-1 p-gutter max-w-[1280px] mx-auto w-full flex flex-col gap-lg">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-md">
          <div>
            <h2 className="font-display-lg text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-xs">Sales Analytics</h2>
            <p className="font-body-base text-body-base text-on-surface-variant">Real-time revenue monitoring and transaction data.</p>
          </div>
          <div className="flex gap-sm">
            <select className="bg-[#0f0f13] border border-outline-variant rounded-lg px-sm py-xs text-body-base font-body-base text-on-surface focus:outline-none focus:border-primary-container transition-all cursor-pointer">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>This Year</option>
              <option>All Time</option>
            </select>
            <button className="bg-[#1e293b] text-white font-body-bold text-body-bold py-xs px-md rounded-lg obsidian-border hover:bg-surface-container-high transition-colors flex items-center gap-xs">
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>download</span>
              Export
            </button>
          </div>
        </div>

        {/* Key Metrics Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
          {/* Metric 1 */}
          <div className="glass-panel obsidian-border rounded-xl p-md relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-colors"></div>
            <div className="flex justify-between items-start mb-sm">
              <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">Total Revenue</p>
              <span className="material-symbols-outlined text-primary">payments</span>
            </div>
            <h3 className="font-display-lg text-headline-lg-mobile text-on-surface tracking-tight">Rp 245.890</h3>
            <div className="mt-sm flex items-center gap-xs text-sm">
              <span className="material-symbols-outlined text-primary" style={{ fontSize: '16px' }}>trending_up</span>
              <span className="text-primary font-body-bold">+12.5%</span>
              <span className="text-on-surface-variant text-xs">vs last period</span>
            </div>
          </div>
          {/* Metric 2 */}
          <div className="glass-panel obsidian-border rounded-xl p-md relative overflow-hidden group">
            <div className="flex justify-between items-start mb-sm">
              <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">Avg Order Value</p>
              <span className="material-symbols-outlined text-tertiary">shopping_cart</span>
            </div>
            <h3 className="font-display-lg text-headline-lg-mobile text-on-surface tracking-tight">Rp 1.240</h3>
            <div className="mt-sm flex items-center gap-xs text-sm">
              <span className="material-symbols-outlined text-tertiary" style={{ fontSize: '16px' }}>trending_flat</span>
              <span className="text-tertiary font-body-bold">+2.1%</span>
              <span className="text-on-surface-variant text-xs">vs last period</span>
            </div>
          </div>
          {/* Metric 3 */}
          <div className="glass-panel obsidian-border rounded-xl p-md relative overflow-hidden group">
            <div className="flex justify-between items-start mb-sm">
              <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">Conversion Rate</p>
              <span className="material-symbols-outlined text-secondary">insights</span>
            </div>
            <h3 className="font-display-lg text-headline-lg-mobile text-on-surface tracking-tight">4.8%</h3>
            <div className="mt-sm flex items-center gap-xs text-sm">
              <span className="material-symbols-outlined text-error" style={{ fontSize: '16px' }}>trending_down</span>
              <span className="text-error font-body-bold">-0.4%</span>
              <span className="text-on-surface-variant text-xs">vs last period</span>
            </div>
          </div>
          {/* Metric 4 */}
          <div className="glass-panel obsidian-border rounded-xl p-md relative overflow-hidden group bg-surface-container-lowest border-primary/30">
            <div className="absolute inset-0 bg-primary/5"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-sm">
                <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">Active Buyers</p>
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                </span>
              </div>
              <h3 className="font-display-lg text-headline-lg-mobile text-primary tracking-tight">1,402</h3>
              <p className="mt-sm font-code text-code text-primary/70">Terminal connections stable</p>
            </div>
          </div>
        </div>

        {/* Charts Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-md h-auto">
          {/* Line Chart: Sales Over Time */}
          <div className="lg:col-span-2 glass-panel obsidian-border rounded-xl p-md flex flex-col">
            <div className="flex justify-between items-center mb-md">
              <h3 className="font-body-bold text-body-bold text-on-surface">Revenue Trends</h3>
              <button className="text-on-surface-variant hover:text-primary transition-colors">
                <span className="material-symbols-outlined">more_horiz</span>
              </button>
            </div>
            <div className="relative flex-1 w-full min-h-[300px]">
              <canvas ref={salesRef} />
            </div>
          </div>
          {/* Doughnut Chart: Breakdown */}
          <div className="glass-panel obsidian-border rounded-xl p-md flex flex-col">
            <div className="flex justify-between items-center mb-md">
              <h3 className="font-body-bold text-body-bold text-on-surface">Sales by Category</h3>
            </div>
            <div className="relative flex-1 w-full min-h-[250px] flex items-center justify-center">
              <canvas ref={categoryRef} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-4">
                <span className="font-label-caps text-label-caps text-on-surface-variant">TOP SELLER</span>
                <span className="font-body-bold text-body-bold text-primary">Ranks</span>
              </div>
            </div>
            {/* Legend */}
            <div className="mt-sm grid grid-cols-2 gap-xs">
              <div className="flex items-center gap-xs">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="font-code text-code text-on-surface-variant text-xs">Ranks (45%)</span>
              </div>
              <div className="flex items-center gap-xs">
                <div className="w-3 h-3 rounded-full bg-secondary"></div>
                <span className="font-code text-code text-on-surface-variant text-xs">Cosmetics (30%)</span>
              </div>
              <div className="flex items-center gap-xs">
                <div className="w-3 h-3 rounded-full bg-tertiary"></div>
                <span className="font-code text-code text-on-surface-variant text-xs">Boosts (15%)</span>
              </div>
              <div className="flex items-center gap-xs">
                <div className="w-3 h-3 rounded-full bg-outline"></div>
                <span className="font-code text-code text-on-surface-variant text-xs">Other (10%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions Table */}
        <div className="glass-panel obsidian-border rounded-xl overflow-hidden flex flex-col">
          <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
            <h3 className="font-body-bold text-body-bold text-on-surface">Recent Transactions</h3>
            <a href="#" className="font-code text-code text-primary hover:text-primary-fixed-dim transition-colors flex items-center gap-xs text-sm">
              View All
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-highest/50">
                  <th className="p-sm font-label-caps text-label-caps text-on-surface-variant font-medium pl-md">TxID</th>
                  <th className="p-sm font-label-caps text-label-caps text-on-surface-variant font-medium">Player</th>
                  <th className="p-sm font-label-caps text-label-caps text-on-surface-variant font-medium">Item</th>
                  <th className="p-sm font-label-caps text-label-caps text-on-surface-variant font-medium">Amount</th>
                  <th className="p-sm font-label-caps text-label-caps text-on-surface-variant font-medium">Status</th>
                  <th className="p-sm font-label-caps text-label-caps text-on-surface-variant font-medium text-right pr-md">Time</th>
                </tr>
              </thead>
              <tbody className="font-code text-code text-on-surface">
                <tr className="border-b border-outline-variant/50 hover:bg-surface-container-high transition-colors">
                  <td className="p-sm pl-md text-on-surface-variant">#TX-9942</td>
                  <td className="p-sm flex items-center gap-xs">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiB6oA2964xKzJMYuvufCLZ6kaw7PblGg0MBWQ_dOWvN75mrvaoG3VpTQlVWak-FkwhR7Dw7uHpIEoFmWZgv-dBVb2lsyVAc66BzqoUdZGP7Jc190GugB1vP4behEdvPz_SjsqMV6ImQR-J7oa_G9EkrPgSj7qzO6DnRfgqOQqqdBK7mzFR5WzX_t8wpdD1p-t9oMK4ik6mMv8-8RADTC9g-nQIlrqi80hXEGC_xuLFBeDfoz01ZPHuaShRhCZAYud8zMbXzRH2z40" alt="Player Avatar" className="w-6 h-6 rounded-sm obsidian-border object-cover" />
                    <span>ViperStrike</span>
                  </td>
                  <td className="p-sm">
                    <span className="inline-flex items-center gap-xs border border-primary/30 bg-primary/10 text-primary px-xs py-[2px] rounded text-xs">
                      <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>military_tech</span>
                      Elite Rank
                    </span>
                  </td>
                  <td className="p-sm font-bold">Rp 4.500</td>
                  <td className="p-sm"><span className="text-[#4ade80]">Completed</span></td>
                  <td className="p-sm text-right text-on-surface-variant pr-md">2 mins ago</td>
                </tr>
                <tr className="border-b border-outline-variant/50 hover:bg-surface-container-high transition-colors">
                  <td className="p-sm pl-md text-on-surface-variant">#TX-9941</td>
                  <td className="p-sm flex items-center gap-xs">
                    <div className="w-6 h-6 rounded-sm bg-surface-container-highest obsidian-border flex items-center justify-center text-xs">NL</div>
                    <span>NovaLust</span>
                  </td>
                  <td className="p-sm">
                    <span className="inline-flex items-center gap-xs border border-secondary/30 bg-secondary/10 text-secondary px-xs py-[2px] rounded text-xs">
                      <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>auto_awesome</span>
                      Aura Pack
                    </span>
                  </td>
                  <td className="p-sm font-bold">Rp 1.200</td>
                  <td className="p-sm"><span className="text-[#4ade80]">Completed</span></td>
                  <td className="p-sm text-right text-on-surface-variant pr-md">15 mins ago</td>
                </tr>
                <tr className="border-b border-outline-variant/50 hover:bg-surface-container-high transition-colors">
                  <td className="p-sm pl-md text-on-surface-variant">#TX-9940</td>
                  <td className="p-sm flex items-center gap-xs">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRIlRabwrYE7vEAbiwDFWpt4hijiwlsJNN7--waeEHIo8eqdImQ7CJ7wu4JZHw8sq7gE8MHTaUlSnSLH4Vx3ZHyirQAW1EVPPYpARJi_ySgjvZ2DCBMskxg94qL_1lVdbmU6aSxH1pS60Jm1eCOnWmMZ0Am0gn0o-e9MrsxVMhGVAJ2gYNcmuWLNSDLTnTByHRgP8YLd8vWy9HrpttEjVqBEWmU-jhE0pp31IOsXlFBkuIU1Y_z9pacnBgk22YosRPkUHkU2bqPA4B" alt="Player Avatar" className="w-6 h-6 rounded-sm obsidian-border object-cover" />
                    <span>ShadowReap</span>
                  </td>
                  <td className="p-sm">
                    <span className="inline-flex items-center gap-xs border border-tertiary/30 bg-tertiary/10 text-tertiary px-xs py-[2px] rounded text-xs">
                      <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>bolt</span>
                      XP Boost x2
                    </span>
                  </td>
                  <td className="p-sm font-bold">Rp 500</td>
                  <td className="p-sm"><span className="text-tertiary">Pending</span></td>
                  <td className="p-sm text-right text-on-surface-variant pr-md">1 hr ago</td>
                </tr>
                <tr className="hover:bg-surface-container-high transition-colors">
                  <td className="p-sm pl-md text-on-surface-variant">#TX-9939</td>
                  <td className="p-sm flex items-center gap-xs">
                    <div className="w-6 h-6 rounded-sm bg-surface-container-highest obsidian-border flex items-center justify-center text-xs">GZ</div>
                    <span>GlitchZero</span>
                  </td>
                  <td className="p-sm">
                    <span className="inline-flex items-center gap-xs border border-primary/30 bg-primary/10 text-primary px-xs py-[2px] rounded text-xs">
                      <span className="material-symbols-outlined" style={{ fontSize: '12px' }}>military_tech</span>
                      Pro Rank
                    </span>
                  </td>
                  <td className="p-sm font-bold">Rp 2.000</td>
                  <td className="p-sm"><span className="text-error">Failed</span></td>
                  <td className="p-sm text-right text-on-surface-variant pr-md">3 hrs ago</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}