export function Navbar() {
  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Announcement bar */}
      <div className="flex h-5 w-full items-center justify-center bg-[#1c6cff] px-5 text-center">
        <p className="text-sm font-medium leading-[1.2] text-white">
          Meet your money assistant &#9656;
        </p>
      </div>

      {/* Main nav */}
      <div className="bg-[#04070d]">
        <div className="mx-auto flex max-w-[633px] items-center justify-between p-2.5">
          {/* Logo */}
          <a href="#" className="flex h-4 w-[95.5px] items-center gap-2 rounded-3xl px-2 py-1">
            <span className="size-4 shrink-0 rounded bg-white/90" />
            <span className="h-4 w-[71.5px] rounded bg-white/90" />
          </a>

          {/* Nav links */}
          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-3 md:flex">
            <a
              href="#features"
              className="text-sm font-medium tracking-[-0.09px] text-white/90"
            >
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium tracking-[-0.09px] text-white/90">
              Pricing
            </a>
            <a href="#reviews" className="text-sm font-medium tracking-[-0.09px] text-white/90">
              Reviews
            </a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a href="#login" className="text-sm font-medium tracking-[-0.09px] text-white/90">
              Log in
            </a>
            <a
              href="#get-started"
              className="rounded-[7px] border border-[rgba(51,136,255,0.16)] bg-gradient-to-b from-[#f9fafb] to-[#f6f7f9] px-3 py-1.5 text-sm font-medium tracking-[-0.09px] text-[#11263b]"
            >
              Get started
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
