import { sitePath } from "@/lib/site-path";

const imageWidths = [480, 960, 1536] as const;

export type PhotoName =
  | "hero"
  | "scene-focus"
  | "scene-evening"
  | "scene-accent"
  | "case-apartment"
  | "case-residence"
  | "case-studio";

type ResponsivePhotoProperties = {
  name: PhotoName;
  description: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

function imageSources(name: PhotoName, format: "avif" | "webp") {
  return imageWidths
    .map(
      (width) =>
        `${sitePath(`/images/${name}-${String(width)}.${format}`)} ${String(width)}w`,
    )
    .join(", ");
}

export function ResponsivePhoto({
  name,
  description,
  sizes,
  className,
  priority = false,
}: ResponsivePhotoProperties) {
  return (
    <picture className={className}>
      <source
        type="image/avif"
        srcSet={imageSources(name, "avif")}
        sizes={sizes}
      />
      <img
        src={sitePath(`/images/${name}-960.webp`)}
        srcSet={imageSources(name, "webp")}
        sizes={sizes}
        width={1536}
        height={1024}
        alt={description}
        draggable={false}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
