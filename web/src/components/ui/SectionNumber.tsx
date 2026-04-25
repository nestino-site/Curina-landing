type Props = {
  value: string;
  className?: string;
};

/** Fraunces index (01, 02…) with hairline */
export function SectionNumber({ value, className = "" }: Props) {
  return (
    <p
      className={`mt-6 font-display text-4xl num-oldstyle text-anthracite/15 leading-none border-b border-line pb-3 inline-block min-w-[2.5ch] ${className}`.trim()}
      aria-hidden
    >
      {value}
    </p>
  );
}
