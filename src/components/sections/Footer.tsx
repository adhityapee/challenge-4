import logoImg from '/assets/footer/logo.png'
import ccpaIcon from '/assets/footer/ccpa-icon.png'
import iconBaby from '/assets/footer/icon-baby.png'
import iconDateNight from '/assets/footer/icon-datenight.png'
import iconHiking from '/assets/footer/icon-hiking.png'
import iconHome from '/assets/footer/icon-home.png'
import iconWedding from '/assets/footer/icon-wedding.png'
import iconDancing from '/assets/footer/icon-dancing.png'
import iconGroceries from '/assets/footer/icon-groceries.png'

const productLinks = ['Overview', 'Features', 'Pricing', 'Download']
const companyLinks = [
  'About',
  'Careers',
  'Developer Spotlight',
  'Privacy Policy',
  'California Privacy Notice',
  'Terms',
]
const resourceLinks = [
  'Help Center',
  'Privacy & Security',
  'Country Leaderboard',
  'Copilot for Employees',
  "What's new?",
]
const socialLinks = ['Instagram', 'Twitter', 'Email']

type Pill = {
  label: string
  icon: string
  bg: string
  rotate: string
  width: string
  top: string
  left: string
}

const pills: Pill[] = [
  {
    label: 'Baby',
    icon: iconBaby,
    bg: '#f3a',
    rotate: '-rotate-[27deg]',
    width: 'w-[95.5px]',
    top: 'top-[18.5px]',
    left: 'left-[-6.3px]',
  },
  {
    label: 'Date night',
    icon: iconDateNight,
    bg: '#9019e6',
    rotate: '',
    width: 'w-[142.8px]',
    top: 'top-[50.5px]',
    left: 'left-[304px]',
  },
  {
    label: 'Hiking',
    icon: iconHiking,
    bg: '#59cc33',
    rotate: 'rotate-[22.5deg]',
    width: 'w-[108.5px]',
    top: 'top-[18.26px]',
    left: 'left-[482.95px]',
  },
  {
    label: 'Home',
    icon: iconHome,
    bg: '#f27f0c',
    rotate: 'rotate-[50deg]',
    width: 'w-[102px]',
    top: 'top-[-5.4px]',
    left: 'left-[410.9px]',
  },
  {
    label: 'wedding',
    icon: iconWedding,
    bg: '#f83',
    rotate: '',
    width: 'w-[127.84px]',
    top: 'top-[50.5px]',
    left: 'left-[592.5px]',
  },
  {
    label: 'Dancing',
    icon: iconDancing,
    bg: '#5c6f8a',
    rotate: '-rotate-[28deg]',
    width: 'w-[125px]',
    top: 'top-[2.5px]',
    left: 'left-[213.98px]',
  },
  {
    label: 'Groceries',
    icon: iconGroceries,
    bg: '#e83030',
    rotate: '',
    width: 'w-[140px]',
    top: 'top-[50.5px]',
    left: 'left-[81px]',
  },
]

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="flex flex-col items-start gap-1.5">
      <p className="text-[8px] font-medium leading-[11.2px] text-white/90">{title}</p>
      {links.map((l) => (
        <p key={l} className="text-[8px] leading-[11.2px] text-[#597caa]">
          {l}
        </p>
      ))}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[rgba(51,136,255,0.16)] bg-[#010d1e] pb-10 pt-10">
      {/* Floating pills bleeding from the section above */}
      <div className="pointer-events-none absolute inset-x-0 -top-12 hidden h-28 select-none md:block">
        <div className="relative mx-auto h-full max-w-[720px]">
          {pills.map((pill) => (
            <div
              key={pill.label}
              className={`absolute flex h-10 items-center justify-center ${pill.top} ${pill.left} ${pill.width}`}
            >
              <div className={`flex-none ${pill.rotate}`}>
                <div
                  className={`relative flex h-10 items-center justify-center gap-1.5 overflow-hidden rounded-[20px] py-2 pl-3 pr-4 shadow-[inset_0_12px_32px_-6px_rgba(255,255,255,0.16),inset_0_-12px_20px_-6px_rgba(0,0,0,0.16)] ${pill.width}`}
                  style={{ backgroundColor: pill.bg }}
                >
                  <span className="block size-6 shrink-0 overflow-hidden">
                    <img src={pill.icon} alt="" className="size-full object-contain" />
                  </span>
                  <span className="whitespace-nowrap bg-gradient-to-b from-white/90 to-white/70 bg-clip-text text-[14px] font-semibold uppercase tracking-[0.56px] text-transparent">
                    {pill.label}
                  </span>
                  <span className="absolute inset-0 rounded-[20px] border border-white/24" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[600px] flex-col gap-10 px-10 sm:flex-row sm:justify-between">
        {/* Logo + legal */}
        <div className="flex flex-col justify-between gap-6 sm:max-w-[164px]">
          <img src={logoImg} alt="Copilot Money" className="size-7 rounded-lg object-contain" />
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <img src={ccpaIcon} alt="" className="h-[7px] w-[14.5px] object-contain" />
              <span className="text-[6.5px] leading-[9.1px] text-[#597caa]">
                Your Privacy Choices
              </span>
            </div>
            <p className="text-[6.5px] leading-[9.1px] text-[#5e85ba]/70">
              © Copyright 2026 Copilot Money, Inc.
              <br />
              Apple Card is issued by Goldman Sachs Bank USA, Salt Lake City Branch.
            </p>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <FooterColumn title="Product" links={productLinks} />
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Resources" links={resourceLinks} />
          <FooterColumn title="Social" links={socialLinks} />
        </div>
      </div>
    </footer>
  )
}
