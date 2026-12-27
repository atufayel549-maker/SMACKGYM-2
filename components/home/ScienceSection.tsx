import { Activity, CalendarDays, Dumbbell, RotateCcw, ScanLine, Utensils } from 'lucide-react'
import { CinematicImage } from './CinematicImage'
import { homeVisuals } from './home-visuals'

const DISCIPLINES = [
  { label: 'Strength & Conditioning', Icon: Dumbbell },
  { label: 'Exercise Physiology', Icon: Activity },
  { label: 'Biomechanics', Icon: ScanLine },
  { label: 'Periodisation', Icon: CalendarDays },
  { label: 'Recovery Science', Icon: RotateCcw },
  { label: 'Sports Nutrition', Icon: Utensils },
]

export function ScienceSection() {
  return (
    <section id="science" aria-labelledby="science-title" className="scroll-mt-[72px] bg-ink py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="eyebrow">02 / Scientific training</p>
        <h2 id="science-title" className="display-title mt-5 max-w-4xl text-[clamp(2.7rem,6.7vw,6.1rem)] text-white">
          Train with science.<br /><span className="text-lime">Not guesswork.</span>
        </h2>
        <p className="mt-6 text-base leading-7 text-muted sm:text-lg">Built on the principles of sport &amp; exercise science.</p>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.35fr_0.65fr] lg:gap-6">
          <div className="relative min-h-[24rem] overflow-hidden bg-surface sm:min-h-[30rem]">
            <CinematicImage image={homeVisuals.strength} sizes="(max-width: 1024px) 100vw, 65vw" className="object-[62%_center]" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 font-display text-2xl uppercase text-white sm:bottom-8 sm:left-8 sm:text-3xl">Purpose in every movement.</p>
          </div>
          <div className="relative min-h-[27rem] overflow-hidden bg-surface sm:min-h-[30rem]">
            <CinematicImage image={homeVisuals.laboratory ?? homeVisuals.movement} sizes="(max-width: 1024px) 100vw, 30vw" fit="contain" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/10" />
            <div aria-hidden="true" className="absolute right-5 top-5 h-12 w-12 border-r border-t border-lime/60" />
            <p className="absolute bottom-6 left-6 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-lime">Training / Movement / Response</p>
          </div>
        </div>

        <ul aria-label="Scientific disciplines" className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 py-3 sm:grid-cols-3 lg:mt-12 lg:grid-cols-6 lg:gap-6">
          {DISCIPLINES.map(({ label, Icon }) => (
            <li key={label} className="group">
              <Icon size={25} strokeWidth={1.25} aria-hidden="true" className="text-white transition-colors duration-500 group-hover:text-lime motion-reduce:transition-none" />
              <span aria-hidden="true" className="mt-4 block h-px w-6 bg-lime" />
              <p className="mt-4 max-w-[10rem] text-sm font-medium leading-6 text-white">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
