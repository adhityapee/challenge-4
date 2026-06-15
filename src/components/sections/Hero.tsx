import babyImg from '/assets/hero/baby.png'
import weddingImg from '/assets/hero/wedding.png'
import dateNightImg from '/assets/hero/datenight.png'
import groceriesImg from '/assets/hero/groceries.png'
import homeImg from '/assets/hero/home.png'
import dancingImg from '/assets/hero/dancing.png'
import hikingImg from '/assets/hero/hiking.png'
import laurelLeft from '/assets/hero/laurel-left.png'
import laurelRight from '/assets/hero/laurel-right.png'
import laurelLeft2 from '/assets/hero/laurel-left2.png'
import laurelRight2 from '/assets/hero/laurel-right2.png'
import appleIcon from '/assets/hero/apple-icon.png'
import appleIcon2 from '/assets/hero/apple-icon2.png'

type Pill = {
  label: string
  icon: string
  color: string
  rotate: string
  top: string
  left: string
  width: string
}

const pills: Pill[] = [
  {
    label: 'Baby',
    icon: babyImg,
    color: '#f3a',
    rotate: '-rotate-[15deg]',
    top: 'top-[174.8px]',
    left: 'left-[500.4px]',
    width: 'w-[95.5px]',
  },
  {
    label: 'wedding',
    icon: weddingImg,
    color: '#f83',
    rotate: 'rotate-[15deg]',
    top: 'top-[249.1px]',
    left: 'left-[483.9px]',
    width: 'w-[128px]',
  },
  {
    label: 'Date night',
    icon: dateNightImg,
    color: '#9019e6',
    rotate: '-rotate-[20deg]',
    top: 'top-[-7.25px]',
    left: 'left-[425.1px]',
    width: 'w-[143px]',
  },
  {
    label: 'Groceries',
    icon: groceriesImg,
    color: '#e83030',
    rotate: 'rotate-[15deg]',
    top: 'top-[32.6px]',
    left: 'left-[487.7px]',
    width: 'w-[140px]',
  },
  {
    label: 'Home',
    icon: homeImg,
    color: '#f27f0c',
    rotate: '-rotate-[15deg]',
    top: 'top-[227px]',
    left: 'left-[10.1px]',
    width: 'w-[102px]',
  },
  {
    label: 'Dancing',
    icon: dancingImg,
    color: '#5c6f8a',
    rotate: '-rotate-[5deg]',
    top: 'top-[118.1px]',
    left: 'left-[-26.9px]',
    width: 'w-[125px]',
  },
  {
    label: 'Hiking',
    icon: hikingImg,
    color: '#59cc33',
    rotate: 'rotate-[22deg]',
    top: 'top-[3.1px]',
    left: 'left-[50.4px]',
    width: 'w-[108.5px]',
  },
]

const badges = [
  { laurelL: laurelLeft, icon: appleIcon, laurelR: laurelRight, label: 'Smart Ways to Save Money' },
  { laurelL: laurelLeft2, icon: appleIcon2, laurelR: laurelRight2, label: "Editor's Choice" },
  { laurelL: laurelLeft2, icon: appleIcon2, laurelR: laurelRight2, label: 'Apple Design Awards Finalist' },
  { laurelL: laurelLeft2, icon: appleIcon2, laurelR: laurelRight2, label: 'Must-Have Finance Apps' },
  { laurelL: laurelLeft, icon: appleIcon, laurelR: laurelRight, label: 'Apps We Love' },
]

export function Hero() {
  return (
    <section className="relative flex flex-col items-center gap-11 overflow-hidden bg-[#04070d] pt-11">
      <div className="relative h-[376.4px] w-full">
        {/* Floating pills */}
        <div className="absolute left-1/2 top-[24.2px] h-[327.5px] w-[600px] -translate-x-1/2">
          {pills.map((pill) => (
            <div
              key={pill.label}
              className={`absolute flex h-10 items-center justify-center ${pill.top} ${pill.left} ${pill.width}`}
            >
              <div className={`flex-none ${pill.rotate}`}>
                <div
                  className="relative flex h-10 items-center justify-center gap-1.5 overflow-hidden rounded-[20px] py-2 pl-3 pr-4 shadow-[inset_2px_2px_8px_0_rgba(255,255,255,0.16),inset_-2px_-2px_8px_0_rgba(0,0,0,0.2)] blur-[1px]"
                  style={{ backgroundColor: pill.color }}
                >
                  <span className="block size-6 shrink-0 overflow-hidden">
                    <img src={pill.icon} alt="" className="size-full object-contain" />
                  </span>
                  <span
                    className="whitespace-nowrap text-[14px] font-semibold uppercase tracking-[0.56px] text-transparent"
                    style={{
                      backgroundImage:
                        'linear-gradient(2deg, rgba(255,255,255,0.9) 4%, rgba(255,255,255,0.7) 96%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                    }}
                  >
                    {pill.label}
                  </span>
                  <span className="absolute inset-0 rounded-[20px] border border-white/24" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Headline + CTA */}
        <div className="absolute left-1/2 top-0 flex w-[600px] -translate-x-1/2 flex-col items-center gap-6 pt-[60px]">
          <h1
            className="bg-gradient-to-b from-[rgba(91,115,149,0.8)] to-[#dfe4ed] bg-clip-text text-center text-[74px] font-semibold leading-[66.6px] tracking-[-1.48px] text-transparent"
            style={{ backgroundClip: 'text', WebkitBackgroundClip: 'text' }}
          >
            Your money, beautifully organized.
          </h1>
          <p className="text-center text-[16px] font-medium leading-[19.2px] text-white/80">
            All of your accounts, spending,
            <br />
            and investments, automatically tracked.
          </p>
          <a
            href="#get-started"
            className="flex items-center gap-1.5 rounded-[10px] bg-gradient-to-r from-[#1a66ff] to-[#1a66ff] p-0.5 shadow-[inset_2px_2px_8px_0_rgba(255,255,255,0.16),inset_-2px_-2px_8px_0_rgba(0,0,0,0.2)]"
          >
            <span className="flex items-center gap-1.5 rounded-[10px] bg-[rgba(0,71,204,0.4)] px-2.5 py-2">
              <span className="flex size-3 items-center justify-center rounded-[3.4px] bg-gradient-to-b from-white/84 to-white shadow-[0_0.5px_0.5px_0_rgba(0,0,0,0.12)]" />
              <span className="bg-gradient-to-t from-white/60 to-white bg-clip-text text-[12px] font-medium text-transparent">
                Get started
              </span>
            </span>
          </a>
        </div>
      </div>

      {/* Award badges row */}
      <div className="mx-auto flex h-8 w-[600px] max-w-full items-center justify-between px-2">
        {badges.map((badge, i) => (
          <div key={i} className="flex items-center justify-center gap-1">
            <img src={badge.laurelL} alt="" className="h-[10.5px] w-[7.5px]" />
            <div className="flex flex-col items-center gap-1">
              <span className="bg-gradient-to-t from-[#a4aebd] to-[#bfc6d3] bg-clip-text text-center text-[6px] font-medium leading-[7.2px] text-transparent">
                {badge.label}
              </span>
              <img src={badge.icon} alt="" className="h-[8.5px] w-[7px]" />
            </div>
            <img src={badge.laurelR} alt="" className="h-[10.5px] w-[7.5px]" />
          </div>
        ))}
      </div>
    </section>
  )
}
