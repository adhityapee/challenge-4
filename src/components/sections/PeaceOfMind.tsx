import mainImg from '/assets/peace/main.png'
import notification1 from '/assets/peace/notification1.png'
import notification2 from '/assets/peace/notification2.png'

export function PeaceOfMind() {
  return (
    <section className="relative overflow-hidden bg-[#04070d] px-10 py-14">
      <div
        className="pointer-events-none absolute inset-0 opacity-12"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 63.6% 22% at 50% 50%, rgba(0,85,204,1) 0%, rgba(0,85,204,0) 100%)',
        }}
      />
      <div className="relative mx-auto flex max-w-[600px] flex-col items-center gap-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col items-start gap-5">
          <div className="flex flex-col gap-1.5">
            <h2 className="max-w-[175px] text-[32px] font-semibold leading-[35.2px] text-white/90">
              Gain peace of mind
            </h2>
            <p className="text-[12px] leading-[16.8px] text-white/80">
              Welcome to Copilot Money,
              <br />
              the money app that just works.
            </p>
          </div>
          <button className="rounded-lg bg-[#1a66ff] px-3 py-2.5 text-[11px] font-medium text-white shadow-[inset_2px_2px_8px_0px_rgba(255,255,255,0.16),inset_-2px_-2px_8px_0px_rgba(0,0,0,0.2)]">
            Get started
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          <img src={mainImg} alt="Copilot Money app screenshot" className="relative z-10 w-full max-w-[326px] object-contain" />
          <img
            src={notification1}
            alt=""
            className="absolute -left-4 top-[20%] hidden w-[86px] rounded-xl object-cover shadow-lg sm:block"
          />
          <img
            src={notification2}
            alt=""
            className="absolute -left-16 bottom-0 hidden w-[160px] rounded-xl object-cover shadow-lg sm:block"
          />
        </div>
      </div>
    </section>
  )
}
