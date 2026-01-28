import { useState } from 'react';
import { Plus, Cross } from 'lucide-react';

type Step = {
  num: string;
  title: string;
  summary: string;
  detail?: string;
  listTitle?: string;
  bullets?: string[];
  accentGradient: string;
};

type FaqType = {
  num: string;
  question: string;
  answer: string;
};

const howToSteps: Step[] = [
  {
    num: '01',
    title: 'Order your QR Tag',
    summary:
      'Pick the car, bike, or fleet-ready version that matches your paint, windshield, or dashboard.',
    detail:
      'We dispatch every order within 24 hours on business days. Each tag ships with pre-applied 3M adhesive and a quick-start guide so you can activate it in minutes.',
    accentGradient: 'from-[#E7F0FF] via-white to-white',
  },
  {
    num: '02',
    title: 'Download the app & set up your profile',
    summary: 'Install the free MeraVaahan app from the Play Store or App Store to unlock the tag.',
    detail:
      'Complete your profile once so we know exactly how to notify you during an alert—no coding or long forms.',
    listTitle: 'Add these essentials:',
    bullets: [
      'Your name & vehicle nickname',
      'Primary & emergency contact numbers',
      'Vehicle registration number',
      'Optional medical or parking notes',
    ],
    accentGradient: 'from-[#F5EEFF] via-white to-white',
  },
  {
    num: '03',
    title: 'Stick the tag & stay protected',
    summary:
      'Clean the mounting spot and press the tag for 30 seconds. It bonds to glass, plastic, or metal without damaging the finish.',
    detail:
      'Anyone who scans your QR sees a smart assistant screen. They can call, WhatsApp, or SMS you without seeing your phone number while you receive masked alerts instantly.',
    accentGradient: 'from-[#FFF1EC] via-white to-white',
  },
];

const faqItems: FaqType[] = [
  {
    num: '01',
    question: 'How fast will I receive my QR tag?',
    answer:
      'Orders placed before 2 PM dispatch the same or next business day. Delivery within India typically takes 2–5 days depending on your postcode, and you will receive tracking details via SMS and email.',
  },
  {
    num: '02',
    question: 'Do I have to install an app for it to work?',
    answer:
      'You only need the MeraVaahan app once to set up or edit your profile. People who scan the tag do not require an app—they simply use their phone camera or any QR reader.',
  },
  {
    num: '03',
    question: 'Will my phone number be visible when someone scans the tag?',
    answer:
      'Never. We route every WhatsApp, SMS, or call through our secure masking layer so the person helping you never sees your direct number, yet you can respond immediately.',
  },
  {
    num: '04',
    question: 'What if I change vehicles or sell the current one?',
    answer:
      'Open the app, select your tag, and update the vehicle details or transfer ownership. The QR stays functional and all future scans reflect the new information instantly.',
  },
  {
    num: '05',
    question: 'Does it work if there is weak or no internet?',
    answer:
      'Yes. We fall back to SMS and voice so alerts still reach you. The included PDF e-tag can also be printed for guards or basements where scanning networks are patchy.',
  },
  {
    num: '06',
    question: 'How do people contact me during an emergency?',
    answer:
      'They scan the QR, choose why they need you, and tap call, WhatsApp, or message. You receive masked notifications with the location and reason so you can respond confidently.',
  },
];

const HowTo = () => {
  const [openList, setOpenList] = useState<string[]>([]);

  const handleOnClick = (num: string) => {
    setOpenList((prev) => (prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]));
  };

  return (
    <>
      {/* Section for How It Works */}
      <section className="mt-20  justify-center bg-gradient-to-b from-white via-[#F5F7FF] to-white">
        <div className="container-custom w-full py-16 px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm uppercase tracking-[0.4em] text-[#6B7280]">Getting started</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#004BFF] mt-3">
              How It Works
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-[#4C4C4C] mt-4">
              Activate your smart parking identity in three intuitive steps.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {howToSteps.map((step) => (
              <div
                key={step.num}
                className="relative overflow-hidden rounded-[36px] border border-[#E5E7EB] bg-white shadow-[0_30px_80px_rgba(15,23,42,0.1)]"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${step.accentGradient} opacity-70`}
                />
                <div className="relative z-10 flex flex-col h-full p-6 sm:p-8 gap-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center rounded-full border border-[#C7D7FF] bg-white/80 px-4 py-1 text-xs font-semibold tracking-[0.3em] text-[#3758F9]">
                      Step {step.num}
                    </span>
                    <span className="h-[1px] flex-1 bg-gradient-to-r from-[#C7D7FF] to-transparent" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#0F172A]">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#1F2933] leading-relaxed">
                      {step.summary}
                    </p>
                    {step.detail && (
                      <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                        {step.detail}
                      </p>
                    )}
                  </div>
                  {step.listTitle && (
                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-[#0F172A]">{step.listTitle}</p>
                      <ul className="space-y-2 text-sm text-[#4B5563]">
                        {step.bullets?.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#004BFF]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#111827] -mb-1 w-full flex justify-center">
        <div className="container-custom w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm uppercase tracking-[0.4em] text-white/60">Support</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">FAQs</h2>
            <p className="text-base sm:text-lg text-white/70 mt-4">
              Everything you need to know about installation, privacy, and keeping your vehicle
              reachable.
            </p>
          </div>

          <div className="mt-14 flex flex-col gap-4 max-w-5xl mx-auto">
            {faqItems.map((item) => {
              const isOpen = openList.includes(item.num);
              const contentId = `faq-panel-${item.num}`;
              return (
                <div
                  key={item.num}
                  className={`rounded-[28px] border transition-all duration-300 ${
                    isOpen
                      ? 'border-white/30 bg-white/[0.08] shadow-[0_25px_70px_rgba(15,23,42,0.45)]'
                      : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleOnClick(item.num)}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-6 text-left"
                  >
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span
                        className={`flex h-10 w-10 min-w-10 min-h-10 items-center justify-center rounded-full border text-sm font-semibold ${
                          isOpen
                            ? 'border-[#7FB0FF] text-white bg-[#1B2B4B]'
                            : 'border-white/30 text-white/80'
                        }`}
                      >
                        {item.num}
                      </span>
                      <p className="text-base sm:text-lg font-semibold text-white">
                        {item.question}
                      </p>
                    </div>
                    <span
                      className={`flex h-10 w-10 min-w-10 min-h-10 items-center justify-center rounded-full border ${
                        isOpen ? 'border-[#7FB0FF] bg-[#1B2B4B]' : 'border-white/20 bg-transparent'
                      }`}
                    >
                      {isOpen ? (
                        <Cross size={18} className="text-white" aria-hidden />
                      ) : (
                        <Plus size={18} className="text-white" aria-hidden />
                      )}
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        id={contentId}
                        className="px-5 pb-6 sm:px-8 sm:pb-8 text-sm sm:text-base text-white/80 leading-relaxed"
                      >
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default HowTo;
