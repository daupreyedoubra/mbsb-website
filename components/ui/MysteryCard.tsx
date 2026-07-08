type MysteryCardProps = {
  index: string;
  category: string;
};

export default function MysteryCard({ index, category }: MysteryCardProps) {
  return (
    <div className="group relative flex aspect-[4/5] w-full flex-col justify-end overflow-hidden rounded-[28px] border border-[rgba(0,168,255,0.15)] bg-gradient-to-br from-ink via-royal-deep to-ink">
      <span
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-8xl font-black leading-none text-white/[0.08]"
        aria-hidden="true"
      >
        {index}
      </span>
      <div className="relative px-5 py-5">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-azure">
          {category}
        </span>
      </div>
    </div>
  );
}
