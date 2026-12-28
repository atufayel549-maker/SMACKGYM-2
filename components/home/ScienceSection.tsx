import { Activity, CalendarDays, Dumbbell, HeartPulse, ScanLine, Utensils } from 'lucide-react'
import { CinematicImage } from './CinematicImage'
import { homeVisuals } from './home-visuals'

const DISCIPLINES = [
  { label: 'Strength & Conditioning', Icon: Dumbbell },
  { label: 'Exercise Physiology', Icon: Activity },
  { label: 'Biomechanics', Icon: ScanLine },
  { label: 'Periodisation', Icon: CalendarDays },
  { label: 'Recovery Science', Icon: HeartPulse },
  { label: 'Sports Nutrition', Icon: Utensils },
]

export function ScienceSection() {
  return (
    <section id="science" aria-labelledby="science-title" className="scroll-mt-[72px] bg-ink py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <p className="eyebrow">02 / Scientific training</p>
        <div className="mt-6 overflow-hidden rounded-3xl bg-[#0d100e]">
          <div className="grid grid-cols-2 gap-1 sm:aspect-[1.8] sm:grid-cols-[3fr_2fr] sm:grid-rows-2">
            <div className="relative col-span-2 aspect-[1.1] overflow-hidden sm:col-span-1 sm:row-span-2 sm:aspect-auto">
              <CinematicImage image={homeVisuals.acceleration} sizes="(max-width: 640px) 100vw, 60vw" />
            </div>
            <div className="relative aspect-[1.4] overflow-hidden sm:aspect-auto">
              <CinematicImage image={homeVisuals.sprint} sizes="(max-width: 640px) 50vw, 40vw" />
            </div>
            <div className="relative aspect-[1.4] overflow-hidden sm:aspect-auto">
              <CinematicImage image={homeVisuals.motion} sizes="(max-width: 640px) 50vw, 40vw" />
            </div>
          </div>
          <div className="p-6 sm:p-8 lg:p-10">
            <h2 id="science-title" className="text-[clamp(2rem,4.5vw,4.25rem)] font-semibold uppercase leading-[1.1] tracking-tight text-white">Train with science. Not guesswork.</h2>
            <p className="mt-6 text-base leading-7 text-lime sm:text-xl">Built on the principles of sport &amp; exercise science.</p>
            <ul aria-label="Scientific disciplines" className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {DISCIPLINES.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-4">
                  <Icon size={28} strokeWidth={1.7} aria-hidden="true" className="shrink-0 text-lime" />
                  <p className="text-base leading-6 text-white lg:text-xl">{label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
