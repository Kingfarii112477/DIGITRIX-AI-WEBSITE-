import {
  Award,
  Compass,
  Lightbulb,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/agencyData';

function ValueIcon({ iconKey }: { iconKey: WhyChooseItem['iconKey'] }) {
  const iconClass = 'h-5 w-5';
  switch (iconKey) {
    case 'lightbulb':
      return <Lightbulb className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={iconClass} aria-hidden="true" />;
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="border-y border-[#E4EAF5] bg-[#F7F9FF] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#176BFF] uppercase">
            Why Choose Us
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight tracking-tight text-[#071638]">
            Why Businesses Choose DIGITRIX AI
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#64708A]">
            Every engagement combines thoughtful creative craft with practical
            AI-assisted workflows so businesses get reliable, modern results.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-[#E4EAF5] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#176BFF]/35 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <div className="brand-gradient-subtle flex h-11 w-11 items-center justify-center rounded-xl text-[#176BFF]">
                  <ValueIcon iconKey={item.iconKey} />
                </div>
                <span className="font-display text-sm font-bold text-[#64708A] tabular-nums">
                  {item.number}
                </span>
              </div>

              <h3 className="font-display mt-5 text-lg font-bold tracking-tight text-[#071638]">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#64708A]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
