import previewImg from '/assets/pricing/app-preview.png'

export function Pricing() {
  return (
    <section className="flex flex-col items-center gap-6 bg-[#04070d] px-10 py-14">
      <h2 className="max-w-[290px] text-center text-[32px] font-semibold leading-[35.2px] text-white/90">
        Honest and thoughtful pricing
      </h2>

      <div className="flex w-full max-w-[600px] flex-col gap-2 sm:flex-row">
        {/* Test drive for free */}
        <div className="relative flex-[759.391] overflow-hidden rounded-xl bg-[radial-gradient(circle_at_85%_0%,_#000f24_0%,_#000d1f_100%)] border border-[#38f]">
          <div className="flex h-full flex-col justify-between gap-6 p-5 sm:flex-row sm:items-start">
            <div className="flex flex-col justify-between gap-6 sm:h-[226px]">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[12px] font-semibold leading-[14.4px] text-white/90">
                  Test drive for free
                </h3>
                <p className="max-w-[112px] text-[8px] leading-[11.2px] text-[#597caa]">
                  Take Copilot for a spin before you connect a single account. If you like what
                  you see, you can start a free trial.
                </p>
              </div>
              <button className="self-start rounded-lg bg-[#1a66ff] px-3 py-2.5 text-[11px] font-medium text-white shadow-[inset_2px_2px_8px_0px_rgba(255,255,255,0.16),inset_-2px_-2px_8px_0px_rgba(0,0,0,0.2)]">
                Get started
              </button>
            </div>
            <div className="flex items-center justify-center overflow-hidden rounded-3xl border border-[rgba(92,143,214,0.2)] bg-[rgba(23,68,130,0.04)] p-1 sm:h-[226px] sm:w-[168px]">
              <img
                src={previewImg}
                alt="Copilot Money app preview"
                className="h-full w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>

        {/* Pricing card */}
        <div className="relative flex flex-[424.609] flex-col items-center gap-7 overflow-hidden rounded-xl border border-[#38f] px-6 py-8 bg-[radial-gradient(circle_at_85%_0%,_#000f24_0%,_#000d1f_100%)]">
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-end gap-0.5">
              <span className="text-[28px] tracking-[0.28px] text-white/90">$7.92</span>
              <span className="text-[28px] tracking-[0.28px] text-white/90">/mo</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[9px] tracking-[-0.09px] text-[#597caa]">$95</span>
              <span className="text-[9px] tracking-[-0.09px] text-[#597caa]">billed yearly</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <span className="text-[9px] tracking-[-0.09px] text-white/90">Yearly</span>
            <span className="relative inline-flex h-[17px] w-[28px] items-center rounded-full border border-[rgba(92,143,214,0.2)] bg-[rgba(51,115,204,0.12)] p-[2.5px]">
              <span className="size-3 rounded-full bg-white/90 shadow-[0_0.18px_0.33px_-0.5px_rgba(20,25,31,0.25),0_1.5px_2.7px_-1px_rgba(20,25,31,0.36)]" />
            </span>
            <span className="text-[9px] tracking-[-0.09px] text-[#5e85ba]/70">Monthly</span>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <p className="text-[8px] text-[#597caa]">No ads, no hidden fees.</p>
            <p className="max-w-[138px] text-[8px] text-[#597caa]">
              Your data stays private, we focus on building the best product for you.
            </p>
            <p className="text-[8px] text-[#597caa]">Why isn&apos;t Copilot free?</p>
          </div>
        </div>
      </div>
    </section>
  )
}
