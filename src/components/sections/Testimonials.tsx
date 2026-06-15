import { Star } from 'lucide-react'
import avatarMkbhd from '/assets/testimonials/avatar-mkbhd.png'
import screenshotMkbhd from '/assets/testimonials/screenshot-mkbhd.png'
import badgeAppstore from '/assets/testimonials/badge-appstore.png'
import avatarJohn from '/assets/testimonials/avatar-johndsaunders.png'
import avatarSunpreet from '/assets/testimonials/avatar-sunpreet.png'
import avatarTyler from '/assets/testimonials/avatar-tylerbytes.png'
import avatarLuca from '/assets/testimonials/avatar-luca.png'
import avatarRaven from '/assets/testimonials/avatar-raven.png'
import avatarJtaby from '/assets/testimonials/avatar-jtaby.png'
import avatarEhsan from '/assets/testimonials/avatar-ehsanmafi.png'
import avatarEnelay from '/assets/testimonials/avatar-enelay.png'

const cardStyle =
  'rounded-[10px] border border-[#38f] bg-[radial-gradient(circle_at_50%_0%,_#01122d_0%,_#000f24_100%)] p-2.5'

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-2 fill-[#ffb800] text-[#ffb800]" />
      ))}
    </div>
  )
}

function AvatarCard({
  avatar,
  name,
  handle,
  title,
  quote,
  image,
}: {
  avatar: string
  name: string
  handle: string
  title?: string
  quote?: string
  image?: string
}) {
  return (
    <div className={cardStyle}>
      <div className="flex items-center gap-2 pb-2">
        <img src={avatar} alt={name} className="size-5 rounded-full object-cover" />
        <div className="flex flex-col">
          <span className="text-[8px] leading-[11.2px] text-white/90">{name}</span>
          <span className="text-[7px] leading-[9.8px] text-[#5e85ba]/70">{handle}</span>
        </div>
      </div>
      {title && (
        <p className="pb-1 text-[8px] leading-[11.2px] text-white/90">{title}</p>
      )}
      {quote && <p className="text-[8px] leading-[11.2px] text-white/90">{quote}</p>}
      {image && (
        <img src={image} alt="" className="mt-2 w-full rounded-lg object-cover" />
      )}
    </div>
  )
}

function StarCard({
  username,
  title,
  quote,
}: {
  username: string
  title: string
  quote: string
}) {
  return (
    <div className={cardStyle}>
      <div className="flex items-center justify-between pb-2">
        <div className="flex flex-col gap-1">
          <Stars />
          <span className="text-[7px] leading-[9.8px] text-[#5e85ba]/70">{username}</span>
        </div>
        <img src={badgeAppstore} alt="App Store" className="h-[15px] w-3 object-contain" />
      </div>
      <p className="pb-1 text-[8px] leading-[11.2px] text-white/90">{title}</p>
      <p className="text-[8px] leading-[11.2px] text-white/90">{quote}</p>
    </div>
  )
}

const column1 = (
  <>
    <AvatarCard
      avatar={avatarMkbhd}
      name="Marques Brownlee"
      handle="@mkbhd"
      title="What's on my Phone 2026!"
      image={screenshotMkbhd}
    />
    <StarCard
      username="Anusan Siva"
      title="A must have personal finance app"
      quote="I wanted an app to track my spending, investments and overall net worth. I've been using it for over 2 years now and it's life changing. The graphs and analysis are beautiful. I'm able to see exactly where all my spend is going and plan for my future. I'd recommend this app to anyone."
    />
    <AvatarCard
      avatar={avatarJohn}
      name="John D Saunders"
      handle="@johndsaunders"
      quote="Been using @mint for close to a decade and switched to @copilotmoney last week and DAMN. This IS the move."
    />
    <StarCard
      username="Filmstudio11"
      title="Totally worth the subscription!"
      quote="This app is amazing. I never thought I would be spending money on a budgeting app but this one is worth it! This is a 5/5 app no questions asked! I recommend this to everyone who cares about seeing the big picture with their personal finances."
    />
    <AvatarCard
      avatar={avatarSunpreet}
      name="Sunpreet"
      handle="@sooonpreet"
      quote="@copilotmoney is awesome, clean design and easy to use"
    />
  </>
)

const column2 = (
  <>
    <StarCard
      username="Tpeterson44"
      title="I've tried them all"
      quote="The YNAB's, the Simplifi's, the Monarch's. You name it, I've used it. So far, for me, Copilot is the everyday finance tool. I love the user interface, the functionality is superb, it connects to my accounts flawlessly and the support has been outstanding. It's not perfect, but not a single product out there is. You'll find some things you don't like, but overall, this one is a keeper."
    />
    <AvatarCard
      avatar={avatarTyler}
      name="TylerByte"
      handle="@tylerbytes"
      quote="@copilotmoney is the best money app I've ever used!!"
    />
    <StarCard
      username="David Thaten"
      title="The Best Budgeting App!!"
      quote="Copilot has been a magical experience so far. They've innovated the experience of budgeting - it helps keep you informed, but the right things are automatic and effortless. You can choose how manual you'd like it to be - or how much you'd like the app to do the work for you. They've solved most of the gaps from mint - and it's easy to get a budget set up. PFM has been over complicated for too long but Copilot has done a great job of making it easy."
    />
    <AvatarCard
      avatar={avatarLuca}
      name="Luca Defreitas-Hansen"
      handle="@lucadefreitash"
      quote="Downloaded @copilotmoney yesterday and already love it. Have multiple cards connected and it breaks everything down and so easy to use"
    />
    <AvatarCard
      avatar={avatarRaven}
      name="Raven Hernandez"
      handle="@RavenSHernandez"
      quote="I use @copilotmoney and actually enjoy it. I've gotten a few friends hooked too."
    />
  </>
)

const column3 = (
  <>
    <AvatarCard
      avatar={avatarJtaby}
      name="Majd Taby"
      handle="@jtaby"
      quote="Shoutout to @copilotmoney for being so so good. Finally got an app with a dashboard showing me all my accounts in one place."
    />
    <StarCard
      username="legochris100"
      title="Amazing Design, Great App to Switch To"
      quote="I've used Mint and Quicken in the past, been somewhat of a power user with Quicken. I love how friendly the iPhone and Mac apps are to use, and how much effort has been spent to get the UX to feel native and clean. They're also really quick to roll out new features, which has been awesome to see the app getting constantly better. If you're looking for a way to track your spending and budgeting, definitely give this app a try!"
    />
    <AvatarCard
      avatar={avatarEhsan}
      name="Ehsan Mafi"
      handle="@essonjon"
      quote="I use @copilotmoney and I love it!"
    />
    <StarCard
      username="sietedos"
      title="So good and waaay better than mint!"
      quote="I was on mint for years, but I'm so happy I switched. Managing my finances is now fun thanks to Copilot. Amazing app and incredible support team that actually listen to their customers!"
    />
    <AvatarCard
      avatar={avatarEnelay}
      name="Enelay"
      handle="@enelayy"
      quote="Early @copilotmoney user, few apps have become homescreen fixtures so quickly. Go get it!"
    />
  </>
)

export function Testimonials() {
  return (
    <section className="flex flex-col items-center gap-8 bg-[#04070d] px-10 py-14">
      <h2 className="text-center text-[32px] font-semibold leading-[35.2px] text-white/90">
        People love Copilot Money
      </h2>

      <div className="grid w-full max-w-[600px] grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="flex flex-col gap-2">{column1}</div>
        <div className="flex flex-col gap-2">{column2}</div>
        <div className="flex flex-col gap-2">{column3}</div>
      </div>
    </section>
  )
}
