import Image from "next/image";

/**
 * Service introduction with image and paragraphs.
 * @param {{ title: string, image?: string, intro?: string[] }} props
 */
export function ServiceIntro({ title, image, intro }) {
  if (!intro?.length && !image) return null;

  return (
    <div className="space-y-6">
      {image ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border shadow-md">
          <Image
            src={image}
            alt={title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-cover"
          />
        </div>
      ) : null}

      {intro?.length ? (
        <div className="space-y-4">
          <h2 className="text-2xl font-extrabold text-navy">Overview</h2>
          {intro.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-base leading-relaxed text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
