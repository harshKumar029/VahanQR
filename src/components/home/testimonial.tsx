import { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';

type Testimonial = {
  name: string;
  role: string;
  company: string;
  city: string;
  vehicle: string;
  text: string;
  rating: number;
  initials: string;
  accent: string;
};

const testimonials: Testimonial[] = [
  {
    name: 'Ishita Kapur',
    role: 'Resident Welfare Lead',
    company: 'DLF Phase 5 RWA',
    city: 'Gurugram, HR',
    vehicle: 'Hyundai Creta',
    text: 'We installed Vahan QR tags across 600+ cars in our towers and every alert now comes with context. No awkward group messages, no personal numbers shared and responders call back within seconds.',
    rating: 5,
    initials: 'IK',
    accent: 'from-sky-500 via-blue-500 to-indigo-600',
  },
  {
    name: 'Ravi Kulkarni',
    role: 'Fleet Ops Lead',
    company: 'MetroGo Rentals',
    city: 'Bengaluru, KA',
    vehicle: '40 EV taxis',
    text: 'Drivers were tired of strangers calling their personal SIMs. Vahan QR funnels everything through the hotline so our command center filters calls yet riders still get their vehicle moved fast.',
    rating: 5,
    initials: 'RK',
    accent: 'from-emerald-500 via-teal-500 to-cyan-500',
  },
  {
    name: 'Megha Suryavanshi',
    role: 'Co-founder',
    company: 'The Riders Co.',
    city: 'Pune, MH',
    vehicle: 'Royal Enfield GT',
    text: 'The reflective Moto tags look stunning on my cafe racer. People reach me via NFC tap instead of peering into the bike. Support configured everything remotely in under 10 minutes.',
    rating: 5,
    initials: 'MS',
    accent: 'from-purple-500 via-violet-500 to-pink-500',
  },
  {
    name: 'Neeraj Shah',
    role: 'Society Secretary',
    company: 'Palm Meadows',
    city: 'Ahmedabad, GJ',
    vehicle: 'BMW 3 Series',
    text: 'We mandated Vahan QR for all visiting cars. Security now alerts guests discreetly and we track resolution time live. The privacy-first IVR keeps everyone comfortable.',
    rating: 5,
    initials: 'NS',
    accent: 'from-orange-500 via-amber-500 to-rose-500',
  },
];

const heroStats = [
  { value: '4.9/5', label: 'Average owner rating' },
  { value: '32k+', label: 'Private alerts resolved' },
  { value: '70+', label: 'Societies onboarded' },
  { value: '54s', label: 'Avg. response time' },
];

type TestimonialCardProps = {
  testimonial: Testimonial;
  isActive: boolean;
};

function TestimonialCard({ testimonial, isActive }: TestimonialCardProps) {
  const { name, role, company, city, vehicle, text, rating, initials, accent } = testimonial;

  return (
    <div className="basis-full shrink-0 px-1 sm:px-3">
      <div
        className={`relative mx-auto max-w-3xl my-8 rounded-[32px] border border-gray-100 bg-gradient-to-br from-white via-blue-50/60 to-white p-4 sm:p-10 md:p-6 transition-all duration-500 ${
          isActive
            ? 'opacity-100 scale-100 md:shadow-[0_20px_20px_rgba(15,23,42,0.12)]'
            : 'opacity-60 scale-95'
        }`}
      >
        <div
          className={`absolute inset-y-10 left-0 w-1 rounded-full bg-gradient-to-b ${accent.replace('from-', 'from-').replace('via-', 'via-').replace('to-', 'to-')}`}
        />
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 md:gap-4">
              <div
                className={`flex h-12 w-12 sm:h-14 sm:w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white text-lg font-semibold`}
              >
                {initials}
              </div>
              <div>
                <p className="text-lg sm:text-xl font-semibold text-gray-900">{name}</p>
                <p className="text-sm text-gray-500 leading-tight">
                  {role} <span className="hidden sm:inline">·</span> {company}
                </p>
                <p className="text-xs uppercase tracking-wide text-gray-400 mt-0.5">{city}</p>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs uppercase tracking-wide text-gray-400">Vehicle</p>
              <p className="text-lg font-semibold text-gray-900">{vehicle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-amber-500">
            {Array.from({ length: rating }).map((_, starIdx) => (
              <Star key={starIdx} size={20} className="fill-amber-400 text-amber-400" />
            ))}
            <span className="text-sm font-semibold text-amber-600">Verified owner</span>
          </div>
          <div className="relative">
            <Quote className="absolute -left-3 -top-4 sm:-left-5 sm:-top-6 h-10 w-10 -z-10 text-blue-200" />
            <p className="text-lg leading-relaxed text-gray-700">{text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TestimonialPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const progress = ((currentSlide + 1) / testimonials.length) * 100;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative w-full py-20 text-gray-900">
      <div className="absolute inset-0" />
      <div className="absolute -top-24 right-1/3 w-[420px] h-[420px] bg-blue-200/40 blur-[160px] rounded-full" />
      <div className="absolute -bottom-10 left-1/4 w-[520px] h-[520px] bg-purple-200/30 blur-[200px] rounded-full" />
      <div className="relative container-custom">
        <div>
          <div className="rounded-[40px] border border-white/60 bg-white/80 backdrop-blur-xl shadow-[0_40px_120px_rgba(15,23,42,0.08)] p-6 sm:p-10 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="text-xs tracking-[0.4em] font-semibold uppercase text-blue-500">
                  Testimonials
                </p>
                <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
                  Real people sharing how Vahan QR protects their rides.
                </h2>
                <p className="mt-4 text-lg text-gray-600 max-w-2xl">
                  Every tag keeps your phone private yet makes you reachable in emergencies.
                  Communities, fleets and solo riders use Vahan QR to turn strangers into helpers
                  within seconds.
                </p>

                <div className="mt-10 grid grid-cols-2 gap-4 max-w-2xl">
                  {heroStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-3xl border border-gray-100 bg-white/80 p-5"
                    >
                      <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                      <p className="text-xs uppercase tracking-wide text-gray-500 mt-1">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="relative h-full rounded-[32px] bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 p-8 text-white overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.16),_transparent_65%)]" />
                  <div className="relative flex flex-col gap-6">
                    <div>
                      <p className="text-xs uppercase tracking-[0.4em] text-white/70">
                        Support promise
                      </p>
                      <p className="mt-3 text-4xl font-semibold">54s avg response</p>
                      <p className="mt-2 text-sm text-white/70">
                        Live IVR routes every alert to the vehicle owner and community guard desk at
                        the same time.
                      </p>
                    </div>
                    <div className="flex gap-4">
                      <div>
                        <p className="text-3xl font-semibold">24 x 7</p>
                        <p className="text-xs uppercase tracking-wide text-white/70">
                          Vahan concierge
                        </p>
                      </div>
                      <div>
                        <p className="text-3xl font-semibold">1.4M</p>
                        <p className="text-xs uppercase tracking-wide text-white/70">
                          Private lookups
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {['NFC tap ready', 'Society branding', 'Fleet onboarding'].map((pill) => (
                        <span
                          key={pill}
                          className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-sm text-white"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <div className="relative">
                <div className="absolute -top-6 right-6 flex items-center gap-2 text-sm font-semibold text-gray-500">
                  <span className="text-gray-900">{String(currentSlide + 1).padStart(2, '0')}</span>
                  <span className="text-gray-400">/</span>
                  <span>{String(testimonials.length).padStart(2, '0')}</span>
                </div>
                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {testimonials.map((testimonial, index) => (
                      <TestimonialCard
                        key={testimonial.name}
                        testimonial={testimonial}
                        isActive={index === currentSlide}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={prevSlide}
                      className="h-12 w-12 rounded-2xl border flex items-center justify-center border-gray-200 bg-white text-gray-700 shadow-sm transition hover:-translate-y-0.5 hover:border-gray-300"
                    >
                      <ArrowLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={nextSlide}
                      className="h-12 w-12 rounded-2xl border flex items-center justify-center border-gray-200 bg-white text-gray-700 shadow-sm transition hover:-translate-y-0.5 hover:border-gray-300"
                    >
                      <ArrowRight className="h-5 w-5" />
                    </button>
                    <div className="hidden md:flex items-center gap-2">
                      {testimonials.map((testimonial, idx) => (
                        <button
                          key={testimonial.name}
                          onClick={() => setCurrentSlide(idx)}
                          className={`h-1.5 w-6 rounded-full transition-all ${
                            idx === currentSlide ? 'bg-blue-600 w-8' : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex-1 sm:max-w-md">
                    <div className="h-1.5 w-full rounded-full bg-gray-200">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialPage;
