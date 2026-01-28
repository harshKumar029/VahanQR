import type { ReactNode } from 'react';
import UpdateImage from '@/assets/images/updates/update1.svg';
import UpdateCard from './update-card';

type UpdateCardContent = {
  image: string;
  title: string;
  description: string;
  tag: string;
  date: string;
  cta?: string;
};

type FilterPill = {
  label: string;
  value: string;
  icon?: ReactNode;
};

const filters: FilterPill[] = [
  { label: 'All', value: 'all' },
  { label: 'Product', value: 'product' },
  { label: 'Community', value: 'community' },
  { label: 'Press', value: 'press' },
  { label: 'Releases', value: 'releases' },
];

const updates: UpdateCardContent[] = [
  {
    title: 'Fleet concierge beta rolls out to Bengaluru RWAs',
    tag: 'Product',
    date: 'Apr 19, 2024',
    description:
      'Gate security now gets a single dashboard to validate tags, log entries, and broadcast masked alerts to parking owners without pen-and-paper logs.',
    cta: 'Read the pilot summary',
    image: UpdateImage,
  },
  {
    title: 'New WhatsApp templates approved for emergency alerts',
    tag: 'Releases',
    date: 'Apr 02, 2024',
    description:
      'We now send templated emergency alerts that include live pins and hazard labels, helping responders get context before they dial you.',
    cta: 'See template examples',
    image: UpdateImage,
  },
  {
    title: 'VahanQR shortlisted in NASSCOM’s safety cohort',
    tag: 'Press',
    date: 'Mar 25, 2024',
    description:
      'The Urban Mobility Forum recognised our privacy-preserving communication stack and the low-friction NFC onboarding flow.',
    cta: 'Read the coverage',
    image: UpdateImage,
  },
  {
    title: 'Ambient battery nudges for long-term parking',
    tag: 'Product',
    date: 'Mar 01, 2024',
    description:
      'Opt in to receive nudges if your car hasn’t moved for 5+ days. We triangulate scan activity to help you prevent battery drain and flat tires.',
    cta: 'Enable the feature',
    image: UpdateImage,
  },
  {
    title: '200+ COD pin codes added for bike tags',
    tag: 'Community',
    date: 'Feb 18, 2024',
    description:
      'Riders asked for faster, cash-on-delivery fulfilment. Our logistics partners now cover tier-2 cities with guaranteed 48-hour delivery.',
    cta: 'Check COD availability',
    image: UpdateImage,
  },
  {
    title: 'AI copilot now suggests response templates',
    tag: 'Product',
    date: 'Feb 05, 2024',
    description:
      'Busy? Tap once to send a polite “On my way” message. The system auto-fills vehicle name, block, and ETA so helpers stay informed.',
    cta: 'Preview the copilot',
    image: UpdateImage,
  },
];

const Updates = () => {
  return (
    <section className="container-custom py-16 px-4">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-[#6B7280]">Newsroom</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#0F172A]">Latest updates</h2>
          <p className="text-base sm:text-lg text-[#4B5563] max-w-2xl">
            Product releases, community rollouts, and safety milestones from the team building
            India’s first privacy-first parking identity network.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-[#D1D5DB] px-5 py-2 text-sm font-semibold text-[#0F172A] hover:border-[#004BFF] hover:text-[#004BFF] transition-colors"
        >
          Subscribe for updates
        </button>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        {filters.map((filter) => (
          <span
            key={filter.value}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              filter.value === 'all'
                ? 'border-[#004BFF] bg-[#E9F1FF] text-[#004BFF]'
                : 'border-[#E5E7EB] text-[#4B5563] hover:border-[#004BFF]/40 hover:text-[#0F172A]'
            }`}
          >
            {filter.icon}
            {filter.label}
          </span>
        ))}
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {updates.map((update) => (
          <UpdateCard key={update.title} update={update} />
        ))}
      </div>
    </section>
  );
};

export default Updates;
