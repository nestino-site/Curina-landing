import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  className?: string;
  priority?: boolean;
  aspectClass?: string;
};

export function EditorialImage({
  src,
  alt,
  caption,
  credit,
  className,
  priority,
  aspectClass = "aspect-[16/10]",
}: Props) {
  const isRemote = src.startsWith("http");

  return (
    <figure className={className}>
      <div
        className={`relative w-full overflow-hidden bg-bone border border-line ${aspectClass}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, min(100vw, 80rem)"
          priority={priority}
          unoptimized={isRemote}
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 font-sans text-xs text-stone leading-relaxed max-w-2xl">
          {caption}
          {credit ? <span className="block mt-1 text-stone/80">{credit}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
