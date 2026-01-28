type UpdateCardType = {
  image: string;
  title: string;
  description: string;
  tag: string;
  date: string;
  cta?: string;
};

const UpdateCard = ({ update }: { update: UpdateCardType }) => {
  const { image, title, description, tag, date, cta } = update;
  return (
    <article className="group flex h-full flex-col rounded-[28px] border border-[#EAECF0] bg-white shadow-[0_20px_70px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:shadow-[0_25px_90px_rgba(15,23,42,0.12)]">
      <div className="relative">
        <img alt={title} className="w-full rounded-t-[28px]" src={image} />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-[#0F172A]">
          {tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 px-6 py-6">
        <div className="text-xs uppercase tracking-[0.3em] text-[#6B7280]">{date}</div>
        <h3 className="text-xl font-semibold text-[#0F172A]">{title}</h3>
        <p className="text-sm text-[#4B5563] leading-relaxed flex-1">{description}</p>
        {cta && (
          <button
            type="button"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#004BFF] hover:text-[#002A80]"
          >
            {cta}
            <span aria-hidden>→</span>
          </button>
        )}
      </div>
    </article>
  );
};

export default UpdateCard;
