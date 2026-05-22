import React from 'react'

type Ticket = {
  id: string
  number: string
  title: string
  category: string
  status: string
  statusColor: 'primary' | 'outline'
  updated: string
}

export default function RecentTickets() {
  const tickets: Ticket[] = [
    {
      id: 'ticket-1',
      number: '#TKT-8992',
      title: 'Missing VIP Rank after purchase',
      category: 'Billing',
      status: 'AWAITING STAFF',
      statusColor: 'primary',
      updated: '2 hours ago'
    },
    {
      id: 'ticket-2',
      number: '#TKT-8841',
      title: 'Client crashes upon entering spawn',
      category: 'Technical',
      status: 'RESOLVED',
      statusColor: 'outline',
      updated: '1 day ago'
    }
  ]

  return (
    <div className="bg-surface-container-lowest metal-border rounded-xl p-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="flex justify-between items-center mb-md border-b border-outline-variant/50 pb-sm">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface flex items-center gap-sm">
          <span className="material-symbols-outlined text-tertiary">history</span>
          Recent Tickets
        </h2>
        <span className="font-label-caps text-label-caps text-outline bg-surface-variant px-sm py-xs rounded">{tickets.length} ACTIVE</span>
      </div>
      <div className="flex flex-col gap-md">
        {tickets.map((ticket) => (
          <div key={ticket.id} className={`bg-[#0d0d0f] rounded-lg p-md flex flex-col md:flex-row md:items-center justify-between gap-md relative ${ticket.category === 'Billing' ? 'metal-border-gold' : 'metal-border'}`}>
            <div className={`absolute top-0 left-0 w-1 h-full rounded-l-lg ${ticket.statusColor === 'primary' ? 'bg-tertiary shadow-[0_0_10px_rgba(255,217,104,0.8)]' : 'bg-outline'}`}></div>
            <div className="pl-sm">
              <div className="flex items-center gap-sm mb-xs">
                <span className={`font-code text-code ${ticket.statusColor === 'primary' ? 'text-tertiary-fixed-dim' : 'text-outline'}`}>{ticket.number}</span>
                <span className="bg-surface-container-highest text-on-surface-variant text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider border border-outline-variant">
                  {ticket.category}
                </span>
              </div>
              <h3 className="font-body-bold text-on-surface">{ticket.title}</h3>
              <p className="font-body-base text-on-surface-variant text-sm mt-1">Last updated: {ticket.updated}</p>
            </div>
            <div className="flex items-center gap-md">
              <span className={`flex items-center gap-xs font-label-caps text-label-caps ${ticket.statusColor === 'primary' ? 'text-primary' : 'text-outline'}`}>
                <span className={`w-2 h-2 rounded-full ${ticket.statusColor === 'primary' ? 'bg-primary shadow-[0_0_5px_#8aebff]' : 'bg-outline'}`}></span>
                {ticket.status}
              </span>
              <button className="p-sm hover:bg-surface-variant rounded-full text-outline hover:text-primary transition-colors">
                <span className="material-symbols-outlined">visibility</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
