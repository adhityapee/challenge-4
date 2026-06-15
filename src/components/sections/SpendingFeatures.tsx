const cardBg =
  'bg-[radial-gradient(circle_at_85%_0%,_#000f24_0%,_#000d1f_100%)] border border-[rgba(51,136,255,0.16)] rounded-xl'

const innerCardBg =
  'bg-gradient-to-br from-[#00132e] to-[#001738] border border-[#00204d] rounded-xl'

const transactions = [
  { name: 'Netflix', emoji: '🍿', category: 'Entertainment', color: '#f04242', amount: '$19.99' },
  { name: 'Food Coop', emoji: '🥑', category: 'Groceries', color: '#40bf40', amount: '$57.81' },
  { name: 'Petite Dumpling', emoji: '🥟', category: 'Restaurants', color: '#cba50b', amount: '$42.36' },
  { name: 'Lemonade', emoji: '☂️', category: 'Insurance', color: '#b271f4', amount: '$73.12' },
  { name: 'Coffee Project', emoji: '☕️', category: 'Coffee', color: '#c08635', amount: '$9.81' },
]

const bars = [
  { month: 'JAN', height: 12, color: '#f43' },
  { month: 'FEB', height: 20, color: '#f43' },
  { month: 'MAR', height: 8, color: '#00cc4b' },
  { month: 'APR', height: 12, color: '#00cc4b' },
  { month: 'MAY', height: 4, color: '#00cc4b' },
  { month: 'JUN', height: 2, color: '#00cc4b' },
  { month: 'JUL', height: 2, color: '#00cc4b' },
]

const cashFlowRows = [
  { emoji: '🥑', label: 'Groceries', amount: '+$240', color: '#94ae43' },
  { emoji: '🚙', label: 'Car', amount: '+$123', color: '#00acfe' },
  { emoji: '⚡️', label: 'Utilities', amount: '+$85', color: '#ffcc02' },
  { emoji: '🔑', label: 'Rent', amount: '+$20', color: '#e1b321' },
  { emoji: '🎟️', label: 'Recreation', amount: '-$180', color: '#ea687c' },
]

const subscriptions = [
  { date: 'Dec 1', emoji: '🎬', label: 'Streaming Service', amount: '$19.99' },
  { date: 'Dec 1', emoji: '💪', label: 'Gym Membership', amount: '$79.99' },
  { date: 'Dec 2', emoji: '🍔', label: 'Food Delivery', amount: '$24.99' },
  { date: 'Dec 5', emoji: '💳', label: 'Card Annual Fee', amount: '$89.99' },
  { date: 'Dec 1', emoji: '🎬', label: 'Streaming Service', amount: '$19.99' },
]

export function SpendingFeatures() {
  return (
    <section className="flex flex-col items-center gap-6 bg-[#04070d] px-10 py-10">
      <h2 className="max-w-[360px] text-center text-[32px] font-semibold leading-[35.2px] text-white/90">
        Track your spending, boost your savings
      </h2>

      <div className="grid w-full max-w-[600px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-12">
        {/* Card 1: Know where your money goes */}
        <div className={`flex flex-col gap-4 p-4 md:col-span-6 md:flex-row ${cardBg}`}>
          <div className="flex flex-col gap-3 md:w-[114px] md:shrink-0">
            <h3 className="text-[12px] font-semibold leading-[14.4px] text-white/90">
              Know where your money goes
            </h3>
            <p className="text-[8px] leading-[11.2px] text-[#597caa]">
              Our AI learns your spending patterns and tags every transaction automatically. The
              more you use it, the smarter it gets.
            </p>
          </div>
          <div className={`flex-1 p-2 ${innerCardBg}`}>
            <div className="flex items-center justify-between px-1 pb-2">
              <span className="text-[7px] font-medium text-white/90">Transactions to review</span>
              <span className="text-[7px] text-[#597caa]">View all</span>
            </div>
            <p className="px-1 pb-1 text-[6px] uppercase tracking-wider text-[#597caa]">today</p>
            <div className="flex flex-col gap-1 px-1">
              {transactions.map((t) => (
                <div key={t.name} className="flex items-center justify-between gap-1">
                  <span className="text-[7px] text-white/90">{t.name}</span>
                  <span
                    className="rounded-xl px-1.5 py-0.5 text-[6px] uppercase"
                    style={{ backgroundColor: `${t.color}29`, color: t.color }}
                  >
                    {t.emoji} {t.category}
                  </span>
                  <span className="text-[7px] text-white/90">{t.amount}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 border-t border-white/5 px-1 pt-1 text-center text-[6px] uppercase tracking-wider text-[#597caa]">
              Mark as reviewed
            </div>
          </div>
        </div>

        {/* Card 2: Follow the line */}
        <div className={`flex flex-col gap-4 p-4 md:col-span-6 ${cardBg}`}>
          <h3 className="text-[12px] font-semibold leading-[14.4px] text-white/90">
            Follow the line
          </h3>
          <p className="max-w-[180px] text-[8px] leading-[11.2px] text-[#597caa]">
            Start your day with a quick look at your spending line, pending refunds, and upcoming
            bills.
          </p>
          <div className="relative flex flex-1 items-end justify-end">
            <span className="absolute right-2 top-0 rounded-lg bg-[#00cc4b] px-2 py-1 text-[7px] font-medium text-[#11263b]">
              $125 under
            </span>
            <svg viewBox="0 0 280 60" className="h-[60px] w-full" preserveAspectRatio="none">
              <polyline
                points="0,40 30,45 60,35 90,42 120,30 150,38 180,15 210,10 240,5 280,3"
                fill="none"
                stroke="#00cc4b"
                strokeWidth="2"
              />
              <circle cx="280" cy="3" r="3" fill="#001533" stroke="#00cc4b" strokeWidth="2.5" />
            </svg>
          </div>
        </div>

        {/* Card 3: Rollovers */}
        <div className={`flex flex-col gap-4 p-4 md:col-span-6 md:flex-row ${cardBg}`}>
          <div className="flex flex-col gap-3 md:w-[114px] md:shrink-0">
            <h3 className="text-[12px] font-semibold leading-[14.4px] text-white/90">Rollovers</h3>
            <p className="text-[8px] leading-[11.2px] text-[#597caa]">
              Didn&apos;t spend your full budget this month? Roll it over and save up for bigger
              purchases.
            </p>
          </div>
          <div className={`flex flex-1 flex-col items-center gap-3 px-6 py-3 ${innerCardBg}`}>
            <div className="flex flex-col items-center gap-1">
              <span className="text-[5.5px] uppercase tracking-wider text-[#597caa]">category</span>
              <span className="text-[19px]">🎟️</span>
              <span className="text-[11px] text-white/90">Entertainment</span>
            </div>
            <div className="flex w-full justify-around">
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-[5.5px] uppercase tracking-wider text-[#597caa]">spent</span>
                <span className="text-[9px] text-white/90">$25.49</span>
                <span className="text-[6.5px] text-[#597caa]">$96.84 under</span>
              </div>
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-[5.5px] uppercase tracking-wider text-[#597caa]">
                  rollover
                </span>
                <span className="text-[9px] text-white/90">$42.33</span>
                <span className="text-[6.5px] text-[#597caa]">from Feb</span>
              </div>
            </div>
            <div className="flex w-full items-end justify-center gap-2">
              {bars.map((bar) => (
                <div key={bar.month} className="flex flex-col items-center gap-1">
                  <div
                    className="w-1.5 rounded-t-lg rounded-b-sm"
                    style={{ height: `${bar.height}px`, backgroundColor: bar.color }}
                  />
                  <span className="text-[5.5px] uppercase text-[#597caa]">{bar.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 4: Cash flow */}
        <div className={`relative flex flex-col gap-3 overflow-hidden p-4 md:col-span-3 ${cardBg}`}>
          <div className="absolute inset-x-0 top-0 z-10 flex flex-col gap-3 bg-gradient-to-b from-[#000f24] from-[60%] to-transparent p-4 pb-8">
            <h3 className="text-[12px] font-semibold leading-[14.4px] text-white/90">Cash flow</h3>
            <p className="text-[8px] leading-[11.2px] text-[#597caa]">
              Income up, expenses down. Track trends with monthly summaries.
            </p>
          </div>
          <div className="mt-[68px] flex flex-col gap-1.5">
            {[...cashFlowRows, ...cashFlowRows].map((row, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 rounded-lg px-2 py-1.5"
                style={{ backgroundColor: `${row.color}29` }}
              >
                <span className="text-[10px]">{row.emoji}</span>
                <span className="flex-1 text-[7px]" style={{ color: row.color }}>
                  {row.label}
                </span>
                <span className="text-[7px] text-white/90">{row.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 5: Spot subscriptions */}
        <div className={`flex flex-col gap-3 p-4 md:col-span-5 ${cardBg}`}>
          <h3 className="text-[12px] font-semibold leading-[14.4px] text-white/90">
            Spot subscriptions
          </h3>
          <p className="text-[8px] leading-[11.2px] text-[#597caa]">
            That streaming service you forgot about? We didn&apos;t.
          </p>
          <p className="text-[7px] uppercase tracking-wider text-[#5e85ba]/70">upcoming</p>
          <div className="flex flex-col gap-1.5">
            {subscriptions.map((sub) => (
              <div
                key={sub.label}
                className={`flex items-center justify-between px-2.5 py-1.5 ${innerCardBg}`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[7px] text-[#597caa]">{sub.date}</span>
                  <span className="text-[10px]">{sub.emoji}</span>
                  <span className="text-[7px] text-white/90">{sub.label}</span>
                </div>
                <span className="text-[7px] text-white/90">{sub.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
