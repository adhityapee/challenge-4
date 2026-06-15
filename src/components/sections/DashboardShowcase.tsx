import dashboardImg from '/assets/dashboard/dashboard-screenshot.png'
import mobileImg from '/assets/dashboard/mobile-screenshot.png'

export function DashboardShowcase() {
  return (
    <section className="flex justify-center bg-[#04070d] px-10 py-8">
      <div className="relative flex w-full max-w-[600px] items-center justify-center">
        {/* Browser-style dashboard window */}
        <div className="relative w-[553px] rounded-xl bg-[rgba(23,68,130,0.04)] p-[3px] shadow-[inset_0_0_6px_0_rgba(38,113,217,0.08),inset_0_-2px_4px_0_rgba(0,0,0,0.32)]">
          <div className="flex flex-col items-center gap-1.5 px-1.5 pb-1.5 pt-1">
            {/* Window chrome */}
            <div className="flex w-full items-center justify-between px-0.5">
              <div className="flex items-center gap-1">
                <span className="size-1.5 rounded-full border border-[rgba(92,143,214,0.2)]" />
                <span className="size-1.5 rounded-full border border-[rgba(92,143,214,0.2)]" />
                <span className="size-1.5 rounded-full border border-[rgba(92,143,214,0.2)]" />
              </div>
              <div className="h-[11px] flex-1 max-w-[245px] rounded-[2.5px] border border-[rgba(92,143,214,0.2)]" />
              <span className="size-1.5 rounded-full border border-[rgba(92,143,214,0.2)]" />
            </div>
            {/* Screenshot */}
            <div className="w-full overflow-hidden rounded-[10px] border border-[rgba(92,143,214,0.2)] shadow-[0_0_4px_0.5px_rgba(38,113,217,0.08),0_0.25px_0.4px_-0.25px_rgba(0,0,0,0.06),0_1px_1.6px_-0.5px_rgba(0,0,0,0.08),0_4px_7.2px_-1px_rgba(0,0,0,0.14)]">
              <img src={dashboardImg} alt="Copilot Money dashboard" className="w-full object-cover" />
            </div>
          </div>
        </div>

        {/* Mobile screenshot peeking from the right */}
        <div className="absolute right-[-90px] top-1/2 hidden h-[377.5px] w-[177.3px] -translate-y-1/2 items-center justify-center rounded-[40px] border border-[rgba(92,143,214,0.2)] bg-[rgba(23,68,130,0.04)] p-[3px] shadow-[-0.12px_0.24px_1.13px_0_rgba(0,8,20,0.07),-0.46px_0.92px_4.3px_0_rgba(0,8,20,0.14),-2px_4px_18.8px_0_rgba(0,8,20,0.45)] lg:flex">
          <img src={mobileImg} alt="Copilot Money mobile app" className="h-full w-full object-contain" />
        </div>
      </div>
    </section>
  )
}
