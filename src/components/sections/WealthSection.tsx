import { Home } from 'lucide-react'
import coinbaseIcon from '/assets/wealth/coinbase.png'
import vanguardIcon from '/assets/wealth/vanguard.png'
import wealthfrontIcon from '/assets/wealth/wealthfront.png'
import schwabIcon from '/assets/wealth/schwab.png'

const cardStyle =
  'rounded-xl border border-[rgba(10,14,20,0.08)] bg-gradient-to-br from-white to-[#fcfcfd] shadow-[0_0.25px_0.6px_-0.5px_rgba(0,0,0,0.03),0_2px_5.2px_-1px_rgba(0,0,0,0.04)]'

const accounts = [
  { icon: coinbaseIcon, bg: '#0052ff', name: 'Coinbase', time: '2 hours ago', pct: '0.22%', positive: false, amount: '$3,360' },
  { icon: vanguardIcon, bg: '#e5072d', name: 'Vanguard', time: '4 hours ago', pct: '1.97%', positive: true, amount: '$6,281' },
  { icon: wealthfrontIcon, bg: '#4840bb', name: 'Wealthfront', time: '2 hours ago', pct: '1.81%', positive: true, amount: '$2,906' },
  { icon: schwabIcon, bg: '#00a0df', name: 'Charles Schwab', time: '8 hours ago', pct: '0.15%', positive: false, amount: '$4,278' },
]

const tickers = [
  { symbol: 'AAPL', name: 'Apple', pct: '1.91%', positive: true },
  { symbol: 'RIVN', name: 'Rivian', pct: '1.52%', positive: true },
  { symbol: 'MSFT', name: 'Microsoft', pct: '1.64%', positive: false },
  { symbol: 'VTI', name: 'Vanguard Total Stock Market Index Fund ETF', pct: '1.47%', positive: true },
]

const allocations = [
  { label: 'Equity', percent: 37 },
  { label: 'Crypto', percent: 22 },
  { label: 'ETF', percent: 15 },
  { label: 'Cash', percent: 1 },
]

function Pill({ pct, positive }: { pct: string; positive: boolean }) {
  const color = positive ? '#00cc4b' : '#f43'
  return (
    <span
      className="rounded-3xl px-2 py-1 text-[6.5px] font-medium tracking-[0.07px]"
      style={{ backgroundColor: `${color}1f`, color }}
    >
      {positive ? '▲' : '▼'} {pct}
    </span>
  )
}

export function WealthSection() {
  return (
    <section className="bg-[#04070d] px-10 py-10">
      <div className="mx-auto flex max-w-[600px] flex-col items-center gap-6 rounded-2xl bg-gradient-to-b from-[#f9fafb] to-[#f6f7f9] px-4 py-14">
        <h2 className="max-w-[314px] text-center text-[32px] font-semibold leading-[35.2px] text-[#11263b]">
          Grow your wealth, track your progress
        </h2>

        <div className="grid w-full grid-cols-1 gap-2 md:grid-cols-12">
          {/* All your money, one screen */}
          <div className={`flex flex-col gap-4 p-4 md:col-span-6 ${cardStyle}`}>
            <div>
              <h3 className="text-[12px] font-semibold leading-[14.4px] text-[#11263b]">
                All your money, one screen
              </h3>
              <p className="mt-1 text-[8px] leading-[11.2px] text-[#7f8ba4]">
                Stocks, crypto, your house. No need to jump between five different apps to see
                your net worth.
              </p>
            </div>

            {/* Balance widget */}
            <div className="flex flex-col gap-2 rounded-xl border border-[rgba(0,32,77,0.07)] bg-white p-3 shadow-[0_0.18px_0.33px_-0.75px_rgba(0,0,0,0.07),0_1.5px_2.7px_-1.5px_rgba(0,0,0,0.05)]">
              <span className="self-center rounded-3xl bg-[#00cc4b]/12 px-2 py-1 text-[6.5px] font-medium tracking-[0.07px] text-[#00cc4b]">
                2.29%
              </span>
              <div className="flex flex-col items-center">
                <span className="text-[11px] text-[#11263b]">$16,825</span>
                <span className="text-[7.5px] tracking-[0.07px] text-[#7f8ba4]">total balance</span>
              </div>
              <svg viewBox="0 0 264 30" className="h-[30px] w-full" preserveAspectRatio="none">
                <polyline
                  points="0,20 30,22 60,18 90,21 120,15 150,19 180,8 210,6 240,3 264,2"
                  fill="none"
                  stroke="#00cc4b"
                  strokeWidth="1.5"
                />
                <circle cx="264" cy="2" r="3" fill="white" stroke="#00cc4b" strokeWidth="2" />
              </svg>
            </div>

            {/* Accounts list */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-[7.5px] tracking-[0.07px]">
                <span className="text-[#11263b]">Accounts</span>
                <span className="text-[#7f8ba4]/60">3m balance change</span>
              </div>
              {accounts.map((acc) => (
                <div key={acc.name} className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="flex size-4 items-center justify-center rounded-full"
                      style={{ backgroundColor: acc.bg }}
                    >
                      <img src={acc.icon} alt="" className="h-2.5 w-2.5 object-contain" />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[7.5px] text-[#11263b]">{acc.name}</span>
                      <span className="text-[6.5px] text-[#7f8ba4]">{acc.time}</span>
                    </div>
                  </div>
                  <Pill pct={acc.pct} positive={acc.positive} />
                  <span className="text-[7.5px] tracking-[0.07px] text-[#11263b]">
                    {acc.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-2 md:col-span-6">
            {/* Live performance */}
            <div className={`flex flex-col gap-4 p-4 ${cardStyle}`}>
              <div>
                <h3 className="text-[12px] font-semibold leading-[14.4px] text-[#11263b]">
                  Live performance
                </h3>
                <p className="mt-1 text-[8px] leading-[11.2px] text-[#7f8ba4]">
                  Live estimates. Check when you want to, not when you have to.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {tickers.map((t) => (
                  <div
                    key={t.symbol}
                    className="flex flex-col gap-2 rounded-lg border border-[rgba(0,32,77,0.07)] bg-white p-2 shadow-[0_0.18px_0.33px_-0.75px_rgba(0,0,0,0.07),0_1.5px_2.7px_-1.5px_rgba(0,0,0,0.05)]"
                  >
                    <div>
                      <p className="truncate text-[7.5px] tracking-[0.07px] text-[#11263b]">
                        {t.symbol}
                      </p>
                      <p className="truncate text-[7.5px] tracking-[0.07px] text-[#7f8ba4]">
                        {t.name}
                      </p>
                    </div>
                    <svg viewBox="0 0 54 24" className="h-6 w-full" preserveAspectRatio="none">
                      <polyline
                        points={
                          t.positive
                            ? '0,17 9,18 18,14 27,15 36,8 45,9 54,3'
                            : '0,6 9,5 18,9 27,8 36,13 45,17 54,19'
                        }
                        fill="none"
                        stroke={t.positive ? '#00cc4b' : '#f43'}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <Pill pct={t.pct} positive={t.positive} />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {/* Allocation */}
              <div className={`flex flex-col gap-4 p-4 ${cardStyle}`}>
                <div>
                  <h3 className="text-[12px] font-semibold leading-[14.4px] text-[#11263b]">
                    Allocation
                  </h3>
                  <p className="mt-1 text-[8px] leading-[11.2px] text-[#7f8ba4]">
                    Too much crypto? Not enough bonds? See how diversified you are.
                  </p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[7.5px] tracking-[0.07px]">
                    <span className="text-[#11263b]">Allocation</span>
                    <span className="text-[#7f8ba4]/60">By percentage</span>
                  </div>
                  {allocations.map((a) => (
                    <div key={a.label} className="flex items-center gap-2">
                      <span className="w-11 text-[7.5px] tracking-[0.07px] text-[#11263b]">
                        {a.label}
                      </span>
                      <div className="h-[3px] flex-1 rounded-full bg-[rgba(0,32,77,0.12)]">
                        <div
                          className="h-[3px] rounded-full bg-[#1c6cff]"
                          style={{ width: `${a.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real estate */}
              <div className={`flex flex-col gap-4 p-4 ${cardStyle}`}>
                <div>
                  <h3 className="text-[12px] font-semibold leading-[14.4px] text-[#11263b]">
                    Real estate
                  </h3>
                  <p className="mt-1 text-[8px] leading-[11.2px] text-[#7f8ba4]">
                    Type in your address. We&apos;ll track what your place is worth.
                  </p>
                </div>
                <div className="flex flex-1 flex-col items-center justify-center gap-1 rounded-lg border border-[rgba(0,32,77,0.07)] bg-white p-3 text-center shadow-[0_0.18px_0.33px_-0.75px_rgba(0,0,0,0.07),0_1.5px_2.7px_-1.5px_rgba(0,0,0,0.05)]">
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#1c6cff] text-white">
                    <Home className="size-3" strokeWidth={2.5} />
                  </span>
                  <p className="text-[7.5px] text-[#11263b]">Start by entering a Zillow URL</p>
                  <p className="text-[6.5px] text-[#7f8ba4]">zillow.com/123-main-street-brooklyn</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
